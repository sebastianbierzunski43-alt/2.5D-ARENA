(function(){
if(window.__p49)return;window.__p49=1;
const START=new Date(2026,11,3,0,0,0).getTime();
const END=START+15*86400000;
const FORCE=false; /* true = test po zakończeniu */
const WIN=30,NAME='Kukiriny',ICON='🌽';
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const left=()=>Math.max(1,Math.ceil((END-Date.now())/86400000));

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:260;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

const st=document.createElement('style');
st.textContent='.kkc{border-color:#ffd93b!important;box-shadow:0 0 14px rgba(255,217,59,.7)}';
document.head.appendChild(st);

/* ---------- START ---------- */
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,want,n){const b=sb(re);if(!b)return;let i=0;while(!want.test(b.textContent)&&i++<(n||5))b.click();}
let want=false;
function start(){
 if(!act())return toast('Tryb '+NAME+' już się zakończył');
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast(NAME+' działają tylko offline');
 cyc(/TRYB/,/3 vs 3/,5);cyc(/MECZ/,/DIAMENTY/,4);cyc(/NOKAUT/,/WYŁ/,2);
 want=true;startGame();
}
const _sg=startGame;
startGame=function(){
 const k=want;want=false;
 _sg.apply(this,arguments);
 if(k&&G&&!G.sd&&!G.sdc&&!G.gm&&!G.kn&&!G.tr)init();
};
function init(){
 G.kk=true;G.time=9999;G.gemT=1e9;G.gems.length=0;
 G.kuk=[];G.kt=120;G.ot=false;G.ksp=2;G.kn2=0;G.kgt=8;G.msg='';G.msgT=0;
 for(const e of G.ents)e.kk=0;
 for(let i=0;i<5;i++)spawnPair(false);
}

/* ---------- KUKIRINY ---------- */
const free=(x,y)=>!hitsSolid(x,y,14);
function spawnPair(gold){
 if(G.kuk.length>=26)return;
 for(let t=0;t<30;t++){
  const x=rand(130,MW/2-80),y=rand(90,MH-90);
  if(!free(x,y)||!free(MW-x,y))continue;
  const v=gold?5:1;
  G.kuk.push({x:x,y:y,v:v,age:0},{x:MW-x,y:y,v:v,age:0});return;
 }
}
const score=()=>{const s=[0,0];for(const e of G.ents)s[e.team]+=e.kk|0;return s;};
const _die=die;
die=function(e,src){
 if(G&&G.kk&&e.kk>0){
  const n=Math.min(12,e.kk),per=Math.ceil(e.kk/n);let lf=e.kk;
  for(let i=0;i<n&&lf>0;i++){
   const v=Math.min(per,lf);lf-=v;
   const a=Math.random()*6.28,d=rand(20,70);
   let x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;
   if(hitsSolid(x,y,10)){x=e.x;y=e.y;}
   G.kuk.push({x:x,y:y,v:v,age:0});
  }
  e.kk=0;
 }
 return _die.apply(this,arguments);
};
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||!G.kk||G.over)return;
 if(G.msgT>0)G.msgT-=dt;
 if(G.count>0)return;
 G.kt-=dt;
 G.ksp-=dt;if(G.ksp<=0){G.ksp=2.2;spawnPair(++G.kn2%7===0);}
 G.kgt-=dt;
 if(G.kgt<=0){
  G.kgt=18;
  if(free(MW/2,MH/2)&&!G.kuk.some(p=>p.v>1&&Math.hypot(p.x-MW/2,p.y-MH/2)<40))G.kuk.push({x:MW/2,y:MH/2,v:5,age:0});
 }
 for(const p of G.kuk)p.age+=dt;
 for(let i=G.kuk.length-1;i>=0;i--){
  const p=G.kuk[i];if(p.age<.4)continue;
  for(const e of G.ents){
   if(e.dead)continue;
   if(Math.hypot(e.x-p.x,e.y-p.y)<e.r+14){
    e.kk=(e.kk|0)+p.v;G.kuk.splice(i,1);
    if(e===P)sfx(880,.1,'triangle',.06,300);
    break;
   }
  }
 }
 const s=score();
 if(s[0]>=WIN||s[1]>=WIN){endGame(s[0]>s[1]?0:s[1]>s[0]?1:-1);return;}
 if(G.ot&&s[0]!==s[1]){endGame(s[0]>s[1]?0:1);return;}
 if(G.kt<=0){
  if(s[0]!==s[1])endGame(s[0]>s[1]?0:1);
  else if(!G.ot){G.ot=true;G.kt=15;G.msg='DOGRYWKA!';G.msgT=2.5;}
  else endGame(-1);
 }
};

/* ---------- BOTY ---------- */
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const sol=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS||isSolid(G.grid[y][x]);
function clr(e,x2,y2){const d=Math.hypot(x2-e.x,y2-e.y),n=Math.ceil(d/14);for(let i=1;i<=n;i++)if(hitsSolid(e.x+(x2-e.x)*i/n,e.y+(y2-e.y)*i/n,e.r-2))return false;return true;}
const nv=e=>e.nv3||(e.nv3={t:0,wp:null,gx:0,gy:0,lx:e.x,ly:e.y,st:0,nu:0,na:0});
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
 if(!G||!G.kk||e.remote||e.dash)return _bot.apply(this,arguments);
 let en=null,ed=230;
 for(const o of G.ents)if(o.team!==e.team&&!o.dead&&vis(o,e.team)){const d=dist(o,e);if(d<ed){ed=d;en=o;}}
 if(en||e.hp<e.max*.3||!G.kuk.length)return _bot.apply(this,arguments);
 let k=null,ks=1e9;
 for(const p of G.kuk){
  const own=e.team===0?p.x<MW/2:p.x>MW/2;
  const sc=Math.hypot(p.x-e.x,p.y-e.y)+(own?0:200)-(p.v>1?150:0);
  if(sc<ks){ks=sc;k=p;}
 }
 if(!k)return _bot.apply(this,arguments);
 go(e,k.x,k.y,dt,6);
};

/* ---------- RYSOWANIE ---------- */
function drawK(p){
 const big=p.v>1,r=big?15:10,y=p.y+Math.sin(TIME*4+p.x)*2;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(p.x,p.y+r,r*.9,r*.4,0,0,7);ctx.fill();
 if(big){ctx.strokeStyle='rgba(255,217,59,'+(.5+.3*Math.sin(TIME*6))+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,y,r+7,0,7);ctx.stroke();}
 ctx.lineWidth=3;ctx.strokeStyle='#14102b';ctx.lineJoin='round';
 ctx.fillStyle='#4cb04a';
 for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(p.x,y+r*.8);ctx.quadraticCurveTo(p.x+q*r*1.2,y+r*.2,p.x+q*r*.5,y-r*.5);ctx.quadraticCurveTo(p.x+q*r*.2,y,p.x,y+r*.8);ctx.fill();ctx.stroke();}
 ctx.fillStyle=big?'#ffe45c':'#ffd93b';
 ctx.beginPath();ctx.ellipse(p.x,y-r*.15,r*.5,r*.95,0,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#e0a020';
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){ctx.beginPath();ctx.arc(p.x+i*r*.22,y-r*.15+j*r*.38,r*.1,0,7);ctx.fill();}
 if(big)tx(ctx,'x'+p.v,p.x,y-r-12,11,'#ffd93b');
}
const _db=drawBushes;
drawBushes=function(a,b,c,d){
 _db.apply(this,arguments);
 if(!G||!G.kk)return;
 ctx.save();for(const p of G.kuk)drawK(p);ctx.restore();
};
const _dm=drawMine;
drawMine=function(){if(G&&G.kk)return;return _dm.apply(this,arguments);};
const _de=drawEnt;
drawEnt=function(e){
 _de.apply(this,arguments);
 if(G&&G.kk&&P&&e.kk>0&&!e.dead&&vis(e,P.team))tx(ctx,ICON+e.kk,e.x,e.y-e.r*2.3-38,12,'#ffd93b');
};
const _hud=drawHUD;
drawHUD=function(){
 if(!G||!G.kk)return _hud.apply(this,arguments);
 const cxm=W/2,sc=score();
 for(const t of[0,1]){
  const x=t?cxm+36:cxm-36-96;
  rr(ctx,x,8,96,34,10);ctx.fillStyle=t?'#e83c3c':'#2f7dff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#14102b';ctx.stroke();
  tx(ctx,ICON+' '+sc[t]+'/'+WIN,x+48,26,17);
 }
 const s=Math.max(0,Math.ceil(G.kt));
 tx(ctx,G.ot?'DOGRYWKA':((s/60|0)+':'+('0'+s%60).slice(-2)),cxm,26,G.ot?12:17);
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(btn.px,btn.py,btn.pr,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(btn.px-6,btn.py-7,4,14);ctx.fillRect(btn.px+2,btn.py-7,4,14);
 if(G.count>0){
  const n=Math.ceil(G.count-.6);
  tx(ctx,n>0?n+'':'WALKA!',cxm,H*.4,n>0?90:64,'#ffd93b');
  tx(ctx,'Zbieraj kukiriny! Pierwsi do '+WIN+' lub najwięcej po 2 min',cxm,H*.58,15);
 }
 if(G.msgT>0)tx(ctx,G.msg,cxm,H*.3,30,'#ffd93b');
 if(P.dead&&!G.over)tx(ctx,'Odrodzenie za '+Math.ceil(P.rs),cxm,H*.45,32,'#fff');
 if(G.over)tx(ctx,G.winner===-1?'REMIS':G.winner===0?'ZWYCIĘSTWO!':'PORAŻKA',cxm,H*.4,70,G.winner===0?'#ffd93b':G.winner===-1?'#fff':'#ff6a6a');
};
const _sr=showResult;
showResult=function(){
 _sr.apply(this,arguments);
 try{if(G&&G.kk){const s=score();document.getElementById('rs').textContent=NAME+': '+s[0]+' : '+s[1]+' • Eliminacje: '+P.kills;}}catch(e){}
};

/* ---------- KARTA W TRYBACH ---------- */
const g=document.getElementById('mgrid');
function addCard(){
 if(!g||!act()||g.querySelector('.kkc'))return;
 const d=document.createElement('div');d.className='mc kkc';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent=ICON;
 d.children[1].textContent=NAME+' ⏳';
 d.children[2].textContent='Tryb limitowany: zbieraj kukiriny z mapy. Pierwsza drużyna do '+WIN+' albo najwięcej po 2 min wygrywa. Kto zginie, gubi swoje kukiriny.';
 d.children[3].textContent='6 graczy • tylko z botami • koniec za '+left()+' dni';
 d.onclick=start;
 g.insertBefore(d,g.firstChild);
}
if(g){new MutationObserver(addCard).observe(g,{childList:true});addCard();}
else if(act()){
 const mb=document.createElement('button');
 mb.className='btn blue small tl';mb.textContent=ICON+' '+NAME;
 document.getElementById('menu').appendChild(mb);
 mb.onclick=start;
}
})();
