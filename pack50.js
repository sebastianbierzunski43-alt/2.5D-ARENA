(function(){
if(window.__p50)return;window.__p50=1;
const START=new Date(2026,11,3,0,0,0).getTime();
const END=START+15*86400000;
const FORCE=false; /* true = test po zakończeniu */
const NAME='Kukirin Showdown',ICON='🛴',BAT=22,NSC=8;
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const left=()=>Math.max(1,Math.ceil((END-Date.now())/86400000));

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:260;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}
const st=document.createElement('style');
st.textContent='.kkc{border-color:#19e6c1!important;box-shadow:0 0 14px rgba(25,230,193,.7)}';
document.head.appendChild(st);

/* ---------- START ---------- */
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,w,n){const b=sb(re);if(!b)return;let i=0;while(!w.test(b.textContent)&&i++<(n||5))b.click();}
let want=false;
function start(){
 if(!act())return toast('Tryb '+NAME+' już się zakończył');
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast(NAME+' działa tylko offline');
 cyc(/TRYB/,/SOLO/,5);cyc(/MECZ/,/DIAMENTY/,4);cyc(/NOKAUT/,/WYŁ/,2);
 want=true;startGame();
}
const free=(x,y)=>!hitsSolid(x,y,20);
function init(){
 G.ku=true;G.sc=[];
 for(let n=0,t=0;n<NSC&&t<400;t++){
  const a=Math.random()*6.28,x=MW/2+Math.cos(a)*rand(140,540),y=MH/2+Math.sin(a)*rand(90,330);
  if(!free(x,y)||G.sc.some(s=>Math.hypot(s.x-x,s.y-y)<160))continue;
  G.sc.push({x:x,y:y,a:Math.random()*6.28,bt:BAT,rider:null});n++;
 }
 for(const e of G.ents){e.rd=null;e.rvx=e.rvy=0;e.rk=0;e.mc=0;}
}
const _sg=startGame;
startGame=function(){
 const k=want;want=false;
 _sg.apply(this,arguments);
 if(k&&G&&G.sd&&!G.gm&&!G.kn&&!G.tr)init();
};

/* ---------- HULAJNOGA ---------- */
function dismount(e){
 const s=e.rd;if(!s)return;
 s.rider=null;s.x=e.x;s.y=e.y;s.a=e.ang;
 e.rd=null;e.mc=1.2;e.rvx=e.rvy=0;
}
function breakSc(s,e){
 G.fx.push({k:'ring',x:s.x,y:s.y,r:50,t:.35,m:.35,col:'#ffb347'});
 const i=G.sc.indexOf(s);if(i>=0)G.sc.splice(i,1);
 if(e){e.rd=null;e.mc=1;e.rvx=e.rvy=0;}
 sfx(150,.25,'sawtooth',.06,-80);
}
const _st=step;
step=function(e,mx,my,dt){
 if(G&&G.ku&&e.rd){
  const k=Math.min(1,dt*3.2);
  e.rvx=(e.rvx||0)+(mx-(e.rvx||0))*k;
  e.rvy=(e.rvy||0)+(my-(e.rvy||0))*k;
  return _st(e,e.rvx*1.65,e.rvy*1.65,dt);
 }
 return _st(e,mx,my,dt);
};
const _ta=tryAttack;
tryAttack=function(e){if(G&&G.ku&&e.rd)dismount(e);return _ta.apply(this,arguments);};
const _ts=trySuper;
trySuper=function(e){if(G&&G.ku&&e.rd)dismount(e);return _ts.apply(this,arguments);};
const _die=die;
die=function(e){if(G&&G.ku&&e.rd)dismount(e);return _die.apply(this,arguments);};

const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||!G.ku||G.over||G.count>0)return;
 for(const e of G.ents){
  if(e.rk>0)e.rk-=dt;
  if(e.dead)continue;
  if(!e.rd){
   if(e.mc>0){e.mc-=dt;continue;}
   for(const s of G.sc){
    if(!s.rider&&s.bt>0&&Math.hypot(e.x-s.x,e.y-s.y)<e.r+20){s.rider=e;e.rd=s;e.rvx=e.rvy=0;if(e===P)sfx(700,.15,'triangle',.06,300);break;}
   }
  }
 }
 for(let i=G.sc.length-1;i>=0;i--){
  const s=G.sc[i],e=s.rider;
  if(!e)continue;
  s.x=e.x;s.y=e.y;s.a=e.ang;s.bt-=dt;
  if(s.bt<=0){breakSc(s,e);continue;}
  if(Math.hypot(e.rvx||0,e.rvy||0)>.55){
   for(const o of G.ents){
    if(o===e||o.dead||o.team===e.team||o.rk>0||o.inv>0)continue;
    if(Math.hypot(o.x-e.x,o.y-e.y)<e.r+o.r+8){
     o.rk=.7;hurt(o,650,e,Math.atan2(o.y-e.y,o.x-e.x),350);
     e.rvx*=.4;e.rvy*=.4;
     G.fx.push({k:'ring',x:o.x,y:o.y,r:60,t:.25,m:.25,col:'#19e6c1'});
     if(P&&dist(o,P)<650)sfx(200,.12,'square',.06,-100);
    }
   }
  }
 }
};

/* ---------- BOTY ---------- */
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const sol=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS||isSolid(G.grid[y][x]);
function clr(e,x2,y2){const d=Math.hypot(x2-e.x,y2-e.y),n=Math.ceil(d/14);for(let i=1;i<=n;i++)if(hitsSolid(e.x+(x2-e.x)*i/n,e.y+(y2-e.y)*i/n,e.r-2))return false;return true;}
const nv=e=>e.nv4||(e.nv4={t:0,wp:null,gx:0,gy:0,lx:e.x,ly:e.y,st:0,nu:0,na:0});
function nav(e,gx,gy){
 if(clr(e,gx,gy))return[gx,gy];
 const a=nv(e);
 if(a.wp&&a.t>0&&Math.hypot(gx-a.gx,gy-a.gy)<TS*2)return a.wp;
 a.t=.25;a.gx=gx;a.gy=gy;
 let tx2=clamp(gx/TS|0,0,COLS-1),ty2=clamp(gy/TS|0,0,ROWS-1);
 if(sol(tx2,ty2)){let f=false;for(let r=1;r<=3&&!f;r++)for(let dy=-r;dy<=r&&!f;dy++)for(let dx=-r;dx<=r&&!f;dx++)if(!sol(tx2+dx,ty2+dy)){tx2+=dx;ty2+=dy;f=true;}}
 const D=new Int16Array(COLS*ROWS).fill(-1),q=[tx2+ty2*COLS];D[q[0]]=0;
 for(let h=0;h<q.length;h++){
  const c=q[h],cx=c%COLS,cy=c/COLS|0;
  for(const[dx,dy]of DIRS){const nx=cx+dx,ny=cy+dy;if(sol(nx,ny)||D[nx+ny*COLS]>=0)continue;D[nx+ny*COLS]=D[c]+1;q.push(nx+ny*COLS);}
 }
 let cx=clamp(e.x/TS|0,0,COLS-1),cy=clamp(e.y/TS|0,0,ROWS-1);
 if(D[cx+cy*COLS]<0){a.wp=[gx,gy];return a.wp;}
 const pts=[];
 for(let i=0;i<8;i++){
  let bx=-1,by=-1,bd=D[cx+cy*COLS];
  for(const[dx,dy]of DIRS){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS)continue;const v=D[nx+ny*COLS];if(v>=0&&v<bd){bd=v;bx=nx;by=ny;}}
  if(bx<0)break;cx=bx;cy=by;pts.push([cx*TS+TS/2,cy*TS+TS/2]);
 }
 let w=pts[0]||[gx,gy];for(const p of pts)if(clr(e,p[0],p[1]))w=p;
 a.wp=w;return w;
}
function go(e,gx,gy,dt,stop){
 const a=nv(e);a.t-=dt;a.nu-=dt;a.st+=dt;
 if(Math.hypot(gx-e.x,gy-e.y)<stop){step(e,0,0,dt);a.lx=e.x;a.ly=e.y;a.st=0;return;}
 let vx,vy;
 if(a.nu>0){vx=Math.cos(a.na);vy=Math.sin(a.na);}
 else{const w=nav(e,gx,gy),l=Math.hypot(w[0]-e.x,w[1]-e.y)||1;vx=(w[0]-e.x)/l;vy=(w[1]-e.y)/l;}
 if(a.st>=.6){if(Math.hypot(e.x-a.lx,e.y-a.ly)<14){a.nu=.5;a.na=Math.random()*6.28;a.wp=null;}a.lx=e.x;a.ly=e.y;a.st=0;}
 const s=steer(e,vx,vy);step(e,s[0],s[1],dt);
 if(s[0]||s[1])e.ang=Math.atan2(s[1],s[0]);
}
const _bot=botAI;
botAI=function(e,dt){
 if(!G||!G.ku||e.remote||e.dash)return _bot.apply(this,arguments);
 const dx=MW/2-e.x,dy=MH/2-e.y,l=Math.hypot(dx,dy)||1;
 if(e.rd){
  if(l>G.gasR-80){const s=steer(e,dx/l,dy/l);step(e,s[0],s[1],dt);e.ang=Math.atan2(dy,dx);return;}
  let tg=null,td=700;
  for(const o of G.ents)if(o!==e&&!o.dead&&vis(o,e.team)){const d=dist(o,e);if(d<td){td=d;tg=o;}}
  const gx=tg?tg.x:MW/2,gy=tg?tg.y:MH/2,ddx=gx-e.x,ddy=gy-e.y,dl=Math.hypot(ddx,ddy)||1;
  if(!tg&&dl<120){step(e,0,0,dt);return;}
  const s=steer(e,ddx/dl,ddy/dl);step(e,s[0],s[1],dt);
  if(s[0]||s[1])e.ang=Math.atan2(s[1],s[0]);
  return;
 }
 if(l>G.gasR-50)return _bot.apply(this,arguments);
 let en=null,ed=230;
 for(const o of G.ents)if(o!==e&&!o.dead&&vis(o,e.team)){const d=dist(o,e);if(d<ed){ed=d;en=o;}}
 if(en||e.mc>0)return _bot.apply(this,arguments);
 let sc=null,sd=520;
 for(const s of G.sc)if(!s.rider&&s.bt>0){const d=Math.hypot(s.x-e.x,s.y-e.y);if(d<sd){sd=d;sc=s;}}
 if(sc)return go(e,sc.x,sc.y,dt,6);
 return _bot.apply(this,arguments);
};

/* ---------- RYSOWANIE ---------- */
function drawSc(x,y,a,ride,bt){
 ctx.save();ctx.translate(x,y);ctx.rotate(a);
 ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=3;ctx.strokeStyle='#14102b';
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,10,30,10,0,0,7);ctx.fill();
 for(const wx of[-24,24]){
  ctx.fillStyle='#2b2b36';ctx.beginPath();ctx.ellipse(wx,0,8,6,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#8aff56';ctx.beginPath();ctx.arc(wx,0,2.5,0,7);ctx.fill();
 }
 ctx.fillStyle='#19e6c1';rr(ctx,-22,-6,44,12,5);ctx.fill();ctx.stroke();
 ctx.fillStyle='#ffd93b';ctx.fillRect(-12,-2,24,4);
 ctx.strokeStyle='#14102b';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(24,-18);ctx.stroke();
 ctx.strokeStyle='#cfd6df';ctx.lineWidth=3.5;ctx.stroke();
 ctx.strokeStyle='#14102b';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(24,-26);ctx.lineTo(24,-10);ctx.stroke();
 ctx.strokeStyle='#ff4a4a';ctx.lineWidth=3.5;ctx.stroke();
 ctx.restore();
 if(!ride){
  ctx.strokeStyle='rgba(25,230,193,'+(.5+.3*Math.sin(TIME*5))+')';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(x,y,34+Math.sin(TIME*5)*3,0,7);ctx.stroke();
  tx(ctx,ICON,x,y-32,18);
  if(bt<BAT-.5){
   rr(ctx,x-18,y+18,36,6,3);ctx.fillStyle='#14102b';ctx.fill();
   rr(ctx,x-17,y+19,Math.max(2,34*bt/BAT),4,2);ctx.fillStyle='#8aff56';ctx.fill();
  }
 }
}
const _dm=drawMine;
drawMine=function(){
 _dm.apply(this,arguments);
 if(!G||!G.ku||!G.sc)return;
 for(const s of G.sc){
  if(s.rider){if(P&&!vis(s.rider,P.team))continue;drawSc(s.x,s.y+6,s.a,true,s.bt);}
  else drawSc(s.x,s.y,s.a,false,s.bt);
 }
};
const _hud=drawHUD;
drawHUD=function(){
 _hud.apply(this,arguments);
 if(!G||!G.ku||!P)return;
 if(G.count>0)tx(ctx,'Znajdź hulajnogę '+ICON+' i taranuj rywali!',W/2,H*.66,15);
 if(P.rd&&!P.dead&&!G.over){
  const w=170,x=W/2-w/2,y=H-34,f=clamp(P.rd.bt/BAT,0,1);
  rr(ctx,x-3,y-3,w+6,18,8);ctx.fillStyle='#14102b';ctx.fill();
  rr(ctx,x,y,Math.max(6,w*f),12,6);ctx.fillStyle=f>.3?'#19e6c1':'#ff6a6a';ctx.fill();
  tx(ctx,ICON+' BATERIA • atak = zeskocz',W/2,y-12,12,'#fff');
 }
};

/* ---------- KARTA W TRYBACH ---------- */
const g=document.getElementById('mgrid');
function addCard(){
 if(!g||!act()||g.querySelector('.kkc'))return;
 const d=document.createElement('div');d.className='mc kkc';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent=ICON;
 d.children[1].textContent=NAME+' ⏳';
 d.children[2].textContent='Tryb limitowany: Showdown Solo z hulajnogami kukirin. Wsiadaj, jedź i taranuj rywali, zanim padnie bateria. Ostatni żywy wygrywa.';
 d.children[3].textContent='10 graczy • tylko z botami • koniec za '+left()+' dni';
 d.onclick=start;
 g.insertBefore(d,g.firstChild);
}
if(g){new MutationObserver(addCard).observe(g,{childList:true});addCard();}
else if(act()){
 const mb=document.createElement('button');
 mb.className='btn blue small tl';mb.textContent=ICON+' Kukirin';
 document.getElementById('menu').appendChild(mb);
 mb.onclick=start;
}
})();
