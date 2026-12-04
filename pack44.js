(function(){
if(window.__p44)return;window.__p44=1;
const GL=100,GY0=380,GY1=620,DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const park=()=>{const p=G.ball;p.x=MW/2;p.y=-5000;p.vx=p.vy=0;};
const _sg=startGame;
startGame=function(){
 _sg.apply(this,arguments);
 try{if(G&&G.bb&&G.ball){G.b2={x:MW/2,y:MH/2,vx:0,vy:0,r:14,rot:0,h:null,lastT:-1,ex:null,ext:0};park();}}catch(e){}
};

/* ---------- PODANIE / STRZAŁ ---------- */
function kick(e,a,sp){
 const b=G.b2;if(b.h!==e)return;
 b.h=null;b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;
 let nx=e.x+Math.cos(a)*(e.r+b.r+3),ny=e.y+Math.sin(a)*(e.r+b.r+3);
 if(hitsSolid(nx,ny,b.r)){nx=e.x;ny=e.y;}
 b.x=nx;b.y=ny;b.ex=e;b.ext=.5;
 e.ang=a;e.atkCd=.45;e.reveal=.6;
 if(P&&dist(e,P)<700)sfx(300,.12,'square',.05,-120);
}
function choose(e,force){
 const gx=e.team===0?MW-75:75,gy=500,dg=Math.hypot(gx-e.x,gy-e.y);
 if(dg<520&&los(e.x,e.y,gx,gy))return{a:Math.atan2(gy-e.y,gx-e.x),sp:Math.min(820,dg*1.15+180),goal:true};
 let best=null,bs=-1e9;
 for(const t of G.ents){
  if(t===e||t.team!==e.team||t.dead)continue;
  const d=dist(e,t);if(d>600||d<90)continue;
  const adv=dg-Math.hypot(gx-t.x,gy-t.y);
  if(adv<40||!los(e.x,e.y,t.x,t.y))continue;
  const sc=adv-d*.2;if(sc>bs){bs=sc;best=t;}
 }
 if(best){
  const px=best.x+(best.vx||0)*.4,py=best.y+(best.vy||0)*.4,d=Math.hypot(px-e.x,py-e.y);
  return{a:Math.atan2(py-e.y,px-e.x),sp:clamp(d*1.05+60,380,800),goal:false};
 }
 return force?{a:Math.atan2(gy-e.y,gx-e.x),sp:640,goal:false}:null;
}
const _fire=doFire;
doFire=function(kind,drag,ang,rg){
 if(G&&G.bb&&G.b2&&P&&G.b2.h===P&&kind==='atk'&&!G.over&&G.count<=0&&!P.dead){
  if(P.atkCd>0)return;
  let a,sp;
  if(drag){a=ang;sp=clamp((rg||300)*1.15+160,420,820);}
  else{const c=choose(P,true);a=c.a;sp=c.sp;}
  kick(P,a,sp);return;
 }
 return _fire.apply(this,arguments);
};
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 if(G&&G.bb&&G.b2&&G.b2.h===e){
  if(e.atkCd>0||e.dead)return false;
  kick(e,ang,clamp((rg||400)*1.1+100,420,800));return true;
 }
 return _ta.apply(this,arguments);
};

/* ---------- UTRATA PIŁKI: super i śmierć ---------- */
const _ts=trySuper;
trySuper=function(e,ang,rg){const r=_ts.apply(this,arguments);if(r&&G&&G.b2)e.sn=1.6;return r;};
function drop(e,vx,vy){const b=G.b2;b.h=null;b.x=e.x;b.y=e.y;b.vx=vx;b.vy=vy;b.ex=e;b.ext=.5;}
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 if(G&&G.b2&&G.b2.h===e&&!e.dead&&!(e.inv>0)&&!G.over&&src&&src!==e&&src.team!==e.team&&src.sn>0){
  const a=typeof ang==='number'?ang:Math.random()*6.28;
  drop(e,Math.cos(a)*320,Math.sin(a)*320);
 }
 return _h.apply(this,arguments);
};

/* ---------- GOL ---------- */
function goal(t){
 G.sc[t]++;
 G.msg='GOL! '+(t===0?'Niebiescy':'Czerwoni');G.msgT=2;
 sfx(660,.5,'triangle',.07,400);
 const b=G.b2;b.x=MW/2;b.y=MH/2;b.vx=b.vy=0;b.h=null;b.lastT=-1;b.ex=null;b.ext=0;
 G.bullets.length=0;G.zones.length=0;
 for(const k of['dyn','fields','jmp','pk','pt','hf','tur','mel'])if(G[k])G[k].length=0;
 for(const e of G.ents){respawn(e);e.px=e.x;e.py=e.y;e.mv=[0,0];e.sn=0;}
 if(G.sc[t]>=3||G.ot){endGame(t);return;}
 G.count=2.2;
}

/* ---------- FIZYKA PIŁKI ---------- */
function bstep(dt){
 const b=G.b2;
 if(b.ext>0)b.ext-=dt;
 if(b.h&&b.h.dead)drop(b.h,0,0);
 if(b.h){
  const h=b.h,o=h.r+b.r*.55;
  let nx=h.x+Math.cos(h.ang)*o,ny=h.y+Math.sin(h.ang)*o;
  if(hitsSolid(nx,ny,b.r)){nx=h.x;ny=h.y;}
  b.x=nx;b.y=ny;b.vx=b.vy=0;b.rot+=dt*4;
 }else{
  const nx=b.x+b.vx*dt;
  if(hitsSolid(nx,b.y,b.r))b.vx=-b.vx*.6;else b.x=nx;
  const ny=b.y+b.vy*dt;
  if(hitsSolid(b.x,ny,b.r))b.vy=-b.vy*.6;else b.y=ny;
  const f=Math.pow(.35,dt);b.vx*=f;b.vy*=f;
  const sp=Math.hypot(b.vx,b.vy);b.rot+=sp*dt*.02;
  if(sp<6)b.vx=b.vy=0;
  let best=null,bd=1e9;
  for(const e of G.ents){
   if(e.dead||(b.ex===e&&b.ext>0))continue;
   const d=Math.hypot(e.x-b.x,e.y-b.y);
   if(d<e.r+b.r+4&&d<bd){bd=d;best=e;}
  }
  if(best){b.h=best;b.lastT=best.team;b.vx=b.vy=0;}
 }
 const inL=b.x<GL&&b.y>GY0&&b.y<GY1,inR=b.x>MW-GL&&b.y>GY0&&b.y<GY1;
 if(inL||inR){
  const def=inL?0:1;
  if(b.lastT===1-def){goal(1-def);return;}
  if(!b.h){
   if(inL){b.x=GL+1;b.vx=Math.abs(b.vx)+150;}
   else{b.x=MW-GL-1;b.vx=-Math.abs(b.vx)-150;}
  }
 }
}
const _u=update;
update=function(dt){
 const on=G&&G.bb&&G.b2&&!G.over;
 if(on)park();
 _u.apply(this,arguments);
 if(!on||!G||G.over||G.count>0)return;
 for(const e of G.ents)if(e.sn>0)e.sn-=dt;
 bstep(dt);
};

/* ---------- RUCH BOTÓW ---------- */
const sol=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS||isSolid(G.grid[y][x]);
function clr(e,x2,y2){const d=Math.hypot(x2-e.x,y2-e.y),n=Math.ceil(d/14);for(let i=1;i<=n;i++)if(hitsSolid(e.x+(x2-e.x)*i/n,e.y+(y2-e.y)*i/n,e.r-2))return false;return true;}
const gn=e=>e.nv2||(e.nv2={t:0,wp:null,gx:0,gy:0,lx:e.x,ly:e.y,st:0,nu:0,na:0});
function nav(e,gx,gy){
 if(clr(e,gx,gy))return[gx,gy];
 const a=gn(e);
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
 const a=gn(e);a.t-=dt;a.nu-=dt;a.st+=dt;
 if(Math.hypot(gx-e.x,gy-e.y)<stop){step(e,0,0,dt);a.lx=e.x;a.ly=e.y;a.st=0;return;}
 let vx,vy;
 if(a.nu>0){vx=Math.cos(a.na);vy=Math.sin(a.na);}
 else{const w=nav(e,gx,gy),l=Math.hypot(w[0]-e.x,w[1]-e.y)||1;vx=(w[0]-e.x)/l;vy=(w[1]-e.y)/l;}
 if(a.st>=.6){if(Math.hypot(e.x-a.lx,e.y-a.ly)<14){a.nu=.5;a.na=Math.random()*6.28;a.wp=null;}a.lx=e.x;a.ly=e.y;a.st=0;}
 const s=steer(e,vx,vy);step(e,s[0],s[1],dt);
 if(s[0]||s[1])e.ang=Math.atan2(s[1],s[0]);
}
function nearEnemy(e,r){
 let en=null,ed=r;
 for(const o of G.ents)if(o.team!==e.team&&!o.dead&&vis(o,e.team)){const d=dist(o,e);if(d<ed){ed=d;en=o;}}
 return en;
}
function fight(e,t,dt){
 const dd=dist(e,t),an=Math.atan2(t.y-e.y,t.x-e.x),ai=e.ai;
 ai.sdT-=dt;if(ai.sdT<=0){ai.sd=Math.random()<.5?1:-1;ai.sdT=rand(.8,2);}
 e.ang=an;
 const ideal=e.d.rng*.6,f=dd>ideal+40?1:dd<ideal-60?-1:0;
 const vx=Math.cos(an)*f+Math.cos(an+1.57)*ai.sd*.7,vy=Math.sin(an)*f+Math.sin(an+1.57)*ai.sd*.7,l=Math.hypot(vx,vy)||1;
 const s=steer(e,vx/l,vy/l);step(e,s[0],s[1],dt);
 if(e.atkCd<=0&&dd<e.d.rng*.95&&los(e.x,e.y,t.x,t.y)){
  if(e.sup>=100&&superOk(e,dd)){trySuper(e,an,dd);e.atkCd=.6;}
  else if(e.ammo>=1&&tryAttack(e,an,dd))e.atkCd=rand(.4,.9);
 }
}
const _bot=botAI;
botAI=function(e,dt){
 if(!G||!G.bb||!G.b2||e.remote||e.dash)return _bot.apply(this,arguments);
 const b=G.b2,gx=e.team===0?MW-75:75,gy=500,h=b.h;
 if(h===e){
  e.bt=(e.bt||0)+dt;
  const c=choose(e,false),en=nearEnemy(e,170);
  if(c&&e.atkCd<=0&&e.bt>.35&&(c.goal||en||e.bt>2.2)){kick(e,c.a,c.sp);e.bt=0;return;}
  go(e,gx,gy,dt,30);return;
 }
 e.bt=0;
 if(h&&h.team!==e.team){
  if(dist(e,h)<e.d.rng*.9&&los(e.x,e.y,h.x,h.y))fight(e,h,dt);else go(e,h.x,h.y,dt,10);
  return;
 }
 const en=nearEnemy(e,200);
 if(en)return fight(e,en,dt);
 if(h){
  go(e,clamp(h.x+(e.team===0?190:-190),120,MW-120),clamp(h.y+((e.i%3)-1)*140,120,MH-120),dt,40);return;
 }
 let near=null,nd=1e9;
 for(const o of G.ents)if(o.team===e.team&&!o.dead&&!o.human&&!o.remote){const d=dist(o,b);if(d<nd){nd=d;near=o;}}
 if(near===e)go(e,b.x,b.y,dt,6);
 else go(e,clamp(b.x+(e.team===0?170:-170),120,MW-120),clamp(b.y+((e.i%3)-1)*130,120,MH-120),dt,40);
};

/* ---------- RYSOWANIE ---------- */
const _db=drawBushes;
drawBushes=function(a,b,c,d){
 _db.apply(this,arguments);
 if(!G||!G.bb||!G.b2)return;
 const bl=G.b2;
 ctx.save();
 if(bl.h){ctx.strokeStyle=bl.h.team===0?'#3d8bff':'#ff4a4a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r+5,0,7);ctx.stroke();}
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(bl.x,bl.y+bl.r*.9,bl.r,bl.r*.5,0,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.strokeStyle='#14102b';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#14102b';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r*.38,0,7);ctx.fill();
 ctx.lineWidth=2;ctx.beginPath();
 for(let i=0;i<5;i++){const an=bl.rot+i*1.2566;ctx.moveTo(bl.x+Math.cos(an)*bl.r*.38,bl.y+Math.sin(an)*bl.r*.38);ctx.lineTo(bl.x+Math.cos(an)*bl.r*.95,bl.y+Math.sin(an)*bl.r*.95);}
 ctx.stroke();ctx.restore();
};
const _hud=drawHUD;
drawHUD=function(){
 if(!G||!G.bb||!G.b2)return _hud.apply(this,arguments);
 const _tx=tx;
 tx=function(c,s,...r){
  if(typeof s==='string'&&s.indexOf('Wepchnij')===0)s='Złap piłkę, podawaj atakiem i wbij ją do bramy rywala';
  return _tx.call(this,c,s,...r);
 };
 try{_hud.apply(this,arguments);}finally{tx=_tx;}
 if(G.b2.h===P&&!G.over&&G.count<=0)_tx(ctx,'Masz piłkę • ATAK = podanie lub strzał',W/2,H*.2,15,'#ffd93b');
};
})();
