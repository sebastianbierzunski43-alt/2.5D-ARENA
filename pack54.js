/* BRAWL ARENA 2.5D — kamera izometryczna, postacie pozostają pionowe */
(function(){
 if(window.__p54)return;
 window.__p54=true;
 const K=Math.SQRT1_2;
 function project(x,y){
  const dx=x-P.x,dy=y-P.y;
  return {x:W/2+(dx-dy)*K*S,y:H*.52+(dx+dy)*K*.5*S};
 }
 function poly(a,fill,stroke,width){
  ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);
  for(let i=1;i<a.length;i++)ctx.lineTo(a[i].x,a[i].y);
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width||1;ctx.stroke();}
 }
 function screenAngle(a){
  const x=Math.cos(a),y=Math.sin(a);
  return Math.atan2((x+y)*K*.5,x-y);
 }
 function groundTile(x,y){
  const c=G.A.c,px=x*TS,py=y*TS,t=G.grid[y][x];
  const a=project(px,py),b=project(px+TS,py),d=project(px,py+TS),cc=project(px+TS,py+TS);
  poly([a,b,cc,d],t===3?c.water:(((x+y)&1)?c.f1:c.f2),'rgba(20,16,43,.12)',1);
  if(t===3){
   const q=project(px+TS/2,py+TS/2),w=Math.sin(TIME*2+x+y)*2*S;
   ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=Math.max(1,2*S);
   ctx.beginPath();ctx.moveTo(q.x-12*S,q.y+w);ctx.quadraticCurveTo(q.x-3*S,q.y-5*S+w,q.x+5*S,q.y+w);ctx.quadraticCurveTo(q.x+13*S,q.y+5*S+w,q.x+20*S,q.y+w);ctx.stroke();
  }else if(t===0){
   const h=((x*73+y*151)*2654435761>>>0)%100;
   if(h<14){const q=project(px+12+h,py+23);ctx.fillStyle=c.deco;ctx.beginPath();ctx.ellipse(q.x,q.y,4*S,2*S,0,0,7);ctx.fill();}
  }
 }
 function wall(x,y,t){
  const c=G.A.c,px=x*TS,py=y*TS,h=(t===4?30:24)*S;
  const a=project(px,py),b=project(px+TS,py),cc=project(px+TS,py+TS),d=project(px,py+TS);
  const A={x:a.x,y:a.y-h},B={x:b.x,y:b.y-h},C={x:cc.x,y:cc.y-h},D={x:d.x,y:d.y-h};
  const side=t===4?c.edgeD:c.wallD,top=t===4?c.edge:c.wall;
  poly([b,cc,C,B],side,'#14102b',2*S);
  poly([d,cc,C,D],side,'#14102b',2*S);
  poly([A,B,C,D],top,'#14102b',2*S);
  ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=2*S;ctx.beginPath();ctx.moveTo(A.x+8*S,A.y+5*S);ctx.lineTo(B.x-8*S,B.y+5*S);ctx.stroke();
 }
 function bush(x,y){
  const c=G.A.c,q=project(x*TS+TS/2,y*TS+TS/2);
  let alpha=.97;
  for(const e of G.ents)if(e.team===P.team&&!e.dead&&Math.abs(e.x-(x*TS+TS/2))<50&&Math.abs(e.y-(y*TS+TS/2))<50){alpha=.58;break;}
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='rgba(0,0,0,.2)';
  ctx.beginPath();ctx.ellipse(q.x,q.y+9*S,22*S,9*S,0,0,7);ctx.fill();
  const leaves=[[-10,2,14],[10,2,14],[0,-9,16]];
  for(const v of leaves){ctx.fillStyle=c.bushD;ctx.beginPath();ctx.ellipse(q.x+v[0]*S,q.y+v[1]*S,v[2]*S,v[2]*.78*S,0,0,7);ctx.fill();ctx.lineWidth=2*S;ctx.strokeStyle='#14102b';ctx.stroke();}
  for(const v of leaves){ctx.fillStyle=c.bush;ctx.beginPath();ctx.ellipse(q.x+(v[0]-2)*S,q.y+(v[1]-3)*S,(v[2]-4)*S,(v[2]-5)*.75*S,0,0,7);ctx.fill();}
  ctx.restore();
 }
 function entity(e){
  if(!vis(e,P.team))return;
  const p=project(e.x,e.y),r=e.r;
  ctx.save();ctx.globalAlpha=(e.inv>0&&((TIME*12|0)%2))?.45:1;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(p.x,p.y+r*1.05*S,r*1.05*S,r*.5*S,0,0,7);ctx.fill();
  ctx.lineWidth=3*S;ctx.strokeStyle=e===P?'#5cff6e':(e.team===0?'#3d8bff':'#ff4a4a');
  ctx.beginPath();ctx.ellipse(p.x,p.y+r*1.05*S,r*1.2*S,r*.6*S,0,0,7);ctx.stroke();
  /* Skala postaci jest równomierna — nie obracamy ani nie ściskamy całego sprite'a. */
  ctx.translate(p.x,p.y);ctx.scale(S,S);
  drawBrawler(ctx,0,Math.sin(e.walk)*2,e.d,screenAngle(e.ang),{flash:e.flash>0});
  const bw=Math.max(48,r*3),bx=-bw/2,by=-r*2.3;
  rr(ctx,bx-2,by-2,bw+4,11,4);ctx.fillStyle='#14102b';ctx.fill();
  rr(ctx,bx,by,Math.max(4,bw*clamp(e.hp/e.max,0,1)),7,3);
  ctx.fillStyle=e===P?'#4cff5c':e.team===0?'#3fa9ff':'#ff4a4a';ctx.fill();
  tx(ctx,Math.ceil(e.hp)+'',0,by-8,13);
  if(e.gems>0){drawGem(ctx,bx-8,by+4,7);tx(ctx,e.gems+'',bx-8,by-9,12,'#e3b8ff');}
  if(e===P)for(let i=0;i<3;i++){const f=clamp(e.ammo-i,0,1);ctx.fillStyle='#14102b';ctx.fillRect(-26+i*18,r*1.8,16,6);ctx.fillStyle='#ffa31a';ctx.fillRect(-25+i*18,r*1.8+1,14*f,4);}
  ctx.restore();
 }
 function gem(g){const p=project(g.x,g.y+Math.sin(TIME*4+g.x)*2);ctx.save();ctx.translate(p.x,p.y);ctx.scale(S,S);drawGem(ctx,0,0,9);ctx.restore();}
 function mine(){
  const p=project(MW/2,MH/2),pulse=1+Math.sin(TIME*3)*.04;
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(S,S);
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(0,13,38,13,0,0,7);ctx.fill();
  for(const v of[[-20,7,.8,'#8a3fe0'],[20,8,.75,'#8a3fe0'],[0,0,1.15,'#b56bff']]){
   ctx.save();ctx.translate(v[0],v[1]);ctx.scale(v[2]*pulse,v[2]*pulse);ctx.fillStyle=v[3];ctx.strokeStyle='#14102b';ctx.lineWidth=3;
   ctx.beginPath();ctx.moveTo(0,-29);ctx.lineTo(17,-5);ctx.lineTo(9,16);ctx.lineTo(-9,16);ctx.lineTo(-17,-5);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(-7,-12);ctx.lineTo(0,-24);ctx.lineTo(4,-9);ctx.closePath();ctx.fill();ctx.restore();
  }ctx.restore();
 }
 function scooter(s){
  const p=project(s.x,s.y);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(screenAngle(s.a||0));ctx.scale(S,S);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,10,37,10,0,0,7);ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle='#14102b';ctx.fillStyle='#171923';rr(ctx,-35,-5,70,12,5);ctx.fill();ctx.stroke();
  ctx.fillStyle='#19e6c1';rr(ctx,-23,-3,46,7,3);ctx.fill();
  ctx.fillStyle='#171923';for(const x of[-28,30]){ctx.beginPath();ctx.arc(x,3,7,0,7);ctx.fill();ctx.stroke();}
  ctx.strokeStyle='#cfd6df';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(22,-28);ctx.lineTo(10,-28);ctx.stroke();ctx.restore();
 }
 function bullet(b){
  if(b.delay>0)return;const p=project(b.x,b.y),a=screenAngle(b.a),len=12*S;
  ctx.save();ctx.lineCap='round';
  if(b.shape==='rocket'){ctx.fillStyle='#14102b';ctx.beginPath();ctx.arc(p.x,p.y,(b.r+3)*S,0,7);ctx.fill();ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(p.x,p.y,b.r*S,0,7);ctx.fill();}
  else if(b.shape==='wave'){ctx.globalAlpha=.8;ctx.strokeStyle='#14102b';ctx.lineWidth=5*S;ctx.beginPath();ctx.arc(p.x,p.y,b.r*S,a-1.1,a+1.1);ctx.stroke();ctx.strokeStyle=b.col;ctx.lineWidth=3*S;ctx.stroke();ctx.globalAlpha=1;}
  else{ctx.strokeStyle='#14102b';ctx.lineWidth=(b.r*2+4)*S;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-Math.cos(a)*len,p.y-Math.sin(a)*len);ctx.stroke();ctx.strokeStyle=b.col;ctx.lineWidth=b.r*2*S;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-Math.cos(a)*len,p.y-Math.sin(a)*len);ctx.stroke();}
  ctx.restore();
 }
 function aim(){
  if(!aim.on||P.dead)return;const d=P.d,a=aim.kind==='atk'?d.ac:d.sc,p=project(P.x,P.y);
  ctx.save();ctx.translate(p.x,p.y);ctx.transform(S*K,S*K*.5,-S*K,S*K*.5,0,0);
  ctx.fillStyle=aim.kind==='atk'?'rgba(255,255,255,.3)':'rgba(255,220,60,.38)';
  if(a.t==='line'){ctx.rotate(aim.ang);ctx.fillRect(0,-a.w/2,a.len,a.w);}
  else if(a.t==='cone'){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,a.len,aim.ang-a.h,aim.ang+a.h);ctx.closePath();ctx.fill();}
  else if(a.t==='circ'){const L=clamp(aim.dist,120,a.len);ctx.beginPath();ctx.arc(Math.cos(aim.ang)*L,Math.sin(aim.ang)*L,a.r,0,7);ctx.fill();ctx.rotate(aim.ang);ctx.fillRect(0,-3,L,6);}
  else{ctx.beginPath();ctx.arc(0,0,a.r,0,7);ctx.fill();}ctx.restore();
 }
 function effect(o){
  const p=project(o.x,o.y),f=1-o.t/o.m;ctx.save();ctx.globalAlpha=1-f;ctx.fillStyle=o.col;ctx.strokeStyle=o.col;
  if(o.k==='ring'){ctx.lineWidth=4*S;ctx.beginPath();ctx.ellipse(p.x,p.y,o.r*(.3+.7*f)*K*S,o.r*(.3+.7*f)*K*.5*S,0,0,7);ctx.stroke();}
  else{ctx.beginPath();ctx.arc(p.x,p.y,o.s*(1-f*.5)*S,0,7);ctx.fill();}ctx.restore();
 }
 render=function(){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#1b1140';ctx.fillRect(0,0,W,H);
  if(!G)return;
  S=Math.max(.65,Math.min(1.7,W/920,H/520));
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)groundTile(x,y);
  const items=[];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const t=G.grid[y][x],depth=(x+y+1)*TS;if(t===1||t===4)items.push({depth,order:0,type:'wall',x,y,t});else if(t===2)items.push({depth,order:1,type:'bush',x,y});}
  for(const z of G.zones)items.push({depth:z.x+z.y,order:1,type:'zone',o:z});
  for(const g of G.gems)items.push({depth:g.x+g.y,order:2,type:'gem',o:g});
  items.push({depth:MW/2+MH/2,order:2,type:'mine'});
  if(G.ku&&Array.isArray(G.sc))for(const s of G.sc)items.push({depth:s.x+s.y,order:2,type:'scooter',o:s});
  for(const e of G.ents)if(!e.dead)items.push({depth:e.x+e.y,order:3,type:'entity',o:e});
  items.sort((a,b)=>a.depth-b.depth||a.order-b.order);
  for(const it of items){
   if(it.type==='wall')wall(it.x,it.y,it.t);else if(it.type==='bush')bush(it.x,it.y);
   else if(it.type==='gem')gem(it.o);else if(it.type==='mine')mine();
   else if(it.type==='scooter')scooter(it.o);else if(it.type==='entity')entity(it.o);
   else if(it.type==='zone'){const z=it.o,p=project(z.x,z.y),f=1-z.t/z.m,r=z.r*(.6+.4*f);ctx.fillStyle='rgba(255,60,60,'+(.15+.25*f)+')';ctx.strokeStyle='rgba(255,60,60,.8)';ctx.lineWidth=3*S;ctx.beginPath();ctx.ellipse(p.x,p.y,r*K*S,r*K*.5*S,0,0,7);ctx.fill();ctx.stroke();}
  }
  aim();for(const b of G.bullets)bullet(b);for(const o of G.fx)effect(o);
  for(const o of G.txt){const p=project(o.x,o.y);ctx.save();ctx.globalAlpha=clamp(o.t/o.m*1.5,0,1);tx(ctx,o.s+'',p.x,p.y-22*S,18*S,o.col);ctx.restore();}
  drawHUD();drawControls();
 };
 updAim=function(x,y){
  const ox=aim.mode==='mouse'?W/2:aim.sx,oy=aim.mode==='mouse'?H*.52:aim.sy;
  const sx=x-ox,sy=y-oy,dx=(sx+2*sy)/(2*K*S),dy=(-sx+2*sy)/(2*K*S),l=Math.hypot(dx,dy);
  if(aim.mode==='mouse'){aim.drag=true;aim.ang=Math.atan2(dy,dx);aim.dist=clamp(l,100,P.d.rng);}
  else if(Math.hypot(sx,sy)>14||aim.drag){aim.drag=true;aim.ang=Math.atan2(dy,dx);aim.dist=clamp(Math.hypot(sx,sy)/(btn.ar*1.8),0,1)*P.d.rng;}
 };
})();