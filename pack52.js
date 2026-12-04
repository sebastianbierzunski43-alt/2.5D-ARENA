(function(){
if(window.__p52)return;window.__p52=1;
const START=new Date(2026,11,3,0,0,0).getTime(),END=START+15*86400000;
const FORCE=false; /* true = karta skinów widoczna po zakończeniu trybu */
const KS='brawlKukSkin1',BAT=22;
const SK=[
 {n:'Klasyczny',c:'#19e6c1',f:'#2b2b36',l:'#ffd93b'},
 {n:'Niebieski',c:'#2f9bff',f:'#16161e',l:'#9fd8ff'},
 {n:'Zielony',c:'#76e04a',f:'#1b2218',l:'#d9ff9a'},
 {n:'Czerwony',c:'#ff3b3b',f:'#241010',l:'#ffc0a0'}
];
let cur=Math.max(0,Math.min(SK.length-1,parseInt(localStorage.getItem(KS)||'0',10)||0));
let mouseOn=false;
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouseOn=true;},true);

/* ---------- RYSOWANIE KUKIRINA ---------- */
function drawSc(c,x,y,a,ride,bt,sk,wh){
 const K=SK[sk]||SK[0];
 c.save();c.translate(x,y);
 c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,wh?18:12,wh?36:32,wh?11:9,0,0,7);c.fill();
 if(wh)c.translate(0,-5);
 c.rotate(a+(wh?Math.sin(TIME*14)*.05:0));
 c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(0,0,40,17,0,0,7);c.fill();
 c.save();c.globalAlpha*=.35;c.fillStyle=K.c;c.beginPath();c.ellipse(0,0,38,15,0,0,7);c.fill();c.restore();
 if(wh){
  for(let i=0;i<3;i++){
   c.fillStyle=i%2?'rgba(255,225,90,.9)':'rgba(255,140,30,.9)';
   c.beginPath();c.moveTo(-34,-5+i*1.5);c.lineTo(-54-Math.random()*14,i*3-3);c.lineTo(-34,5-i*1.5);c.closePath();c.fill();
  }
 }
 c.fillStyle='#14141c';rr(c,-36,-6,15,12,5);c.fill();c.stroke();
 c.fillStyle='#9aa0a8';c.beginPath();c.arc(-28,0,2.6,0,7);c.fill();
 c.fillStyle='#ff4a4a';c.fillRect(-37,-2,3,4);
 c.fillStyle=K.f;rr(c,-24,-9,46,18,7);c.fill();c.stroke();
 c.fillStyle=K.c;rr(c,-20,-4.5,38,9,4);c.fill();
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.beginPath();
 for(let i=-16;i<=14;i+=5){c.moveTo(i,-3);c.lineTo(i,3);}
 c.stroke();
 c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle=wh?'rgba(20,20,28,.45)':'#14141c';rr(c,22,-7,17,14,6);c.fill();c.stroke();
 c.fillStyle=wh?'rgba(154,160,168,.5)':'#9aa0a8';c.beginPath();c.arc(31,0,3,0,7);c.fill();
 c.strokeStyle='#14102b';c.lineWidth=6;c.beginPath();c.moveTo(20,0);c.lineTo(31,0);c.stroke();
 c.strokeStyle='#cfd6df';c.lineWidth=3;c.stroke();
 c.strokeStyle='#14102b';c.lineWidth=7;c.beginPath();c.moveTo(18,-15);c.lineTo(18,15);c.stroke();
 c.strokeStyle='#cfd6df';c.lineWidth=3.5;c.stroke();
 for(const q of[-1,1]){c.fillStyle=K.c;c.lineWidth=2.5;c.strokeStyle='#14102b';c.beginPath();c.arc(18,q*15,3.8,0,7);c.fill();c.stroke();}
 c.fillStyle=K.l;c.beginPath();c.arc(39,0,2.8,0,7);c.fill();
 c.restore();
}
function freeLabel(s){
 ctx.strokeStyle='rgba(25,230,193,'+(.5+.3*Math.sin(TIME*5))+')';ctx.lineWidth=3;
 ctx.beginPath();ctx.arc(s.x,s.y,38+Math.sin(TIME*5)*3,0,7);ctx.stroke();
 tx(ctx,'🛴',s.x,s.y-36,18);
 if(s.bt<BAT-.5){
  rr(ctx,s.x-18,s.y+20,36,6,3);ctx.fillStyle='#14102b';ctx.fill();
  rr(ctx,s.x-17,s.y+21,Math.max(2,34*s.bt/BAT),4,2);ctx.fillStyle='#8aff56';ctx.fill();
 }
}
const _dm=drawMine;
drawMine=function(){
 if(!G||!G.ku||!G.sc)return _dm.apply(this,arguments);
 const sc=G.sc;G.sc=[];
 try{_dm.apply(this,arguments);}finally{G.sc=sc;}
 for(const s of sc){
  const r=s.rider;
  if(r){
   if(P&&!vis(r,P.team))continue;
   const sk=r===P?cur:(r.ksk===undefined?(r.ksk=Math.random()*SK.length|0):r.ksk);
   drawSc(ctx,s.x,s.y+6,s.a,true,s.bt,sk,r.wh>0);
  }else{
   if(s.sk===undefined)s.sk=Math.random()*SK.length|0;
   drawSc(ctx,s.x,s.y,s.a,false,s.bt,s.sk,false);freeLabel(s);
  }
 }
};

/* ---------- ZEJŚCIE ---------- */
function dism(e){
 const s=e.rd;if(!s)return;
 s.rider=null;s.x=e.x;s.y=e.y;s.a=e.ang;
 e.rd=null;e.mc=1.2;e.rvx=e.rvy=0;e.wh=0;
}
const db=()=>({x:btn.ax,y:btn.ay-btn.ar*2.5,r:btn.ar*.5});
window.addEventListener('pointerdown',e=>{
 mouseOn=e.pointerType==='mouse';
 if(e.target!==cv||mouseOn||state!=='play'||!G||!G.ku||!P||!P.rd||P.dead||G.over)return;
 const b=db();
 if(Math.hypot(e.clientX-b.x,e.clientY-b.y)<b.r+10){e.preventDefault();e.stopImmediatePropagation();dism(P);}
},true);
window.addEventListener('keydown',e=>{
 if(e.target&&e.target.tagName==='INPUT')return;
 if(e.key.toLowerCase()==='f'&&!e.repeat&&state==='play'&&G&&G.ku&&P&&P.rd&&!P.dead)dism(P);
},true);

/* ---------- STRZELANIE NA HULAJNODZE, WHEELIE ---------- */
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 if(G&&G.ku&&e.rd){
  if(e.wh>0)return false;
  const rd=e.rd;e.rd=null;
  let r;
  try{r=_ta.apply(this,arguments);}finally{e.rd=rd;}
  return r;
 }
 return _ta.apply(this,arguments);
};
const _ts=trySuper;
trySuper=function(e,ang,rg){
 if(G&&G.ku&&e.rd){
  if(e.dead||e.stun>0||e.sup<100||e.wh>0)return false;
  e.sup=0;e.wh=5;e.reveal=1.2;
  G.fx.push({k:'ring',x:e.x,y:e.y,r:80,t:.4,m:.4,col:'#ffb347'});
  sfx(220,.5,'sawtooth',.07,500);
  return true;
 }
 return _ts.apply(this,arguments);
};
const _st=step;
step=function(e,mx,my,dt){
 if(G&&G.ku&&e.rd&&e.wh>0){mx*=1.3;my*=1.3;}
 return _st(e,mx,my,dt);
};
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 if(G&&G.ku&&src&&src.rd&&src.wh>0&&dmg===650&&kb===350){dmg=1000;kb=520;}
 return _h.call(this,e,dmg,src,ang,kb);
};
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||!G.ku||G.over||G.count>0)return;
 for(const e of G.ents){
  if(e.dead)continue;
  if(!e.rd){e.wh=0;continue;}
  e.sup=Math.min(100,e.sup+dt*3);
  if(e.wh>0){
   e.wh-=dt;e.rd.bt-=dt*.5;
   if(Math.random()<dt*28)G.fx.push({k:'p',x:e.x-Math.cos(e.ang)*30,y:e.y-Math.sin(e.ang)*30,vx:-Math.cos(e.ang)*140+rand(-70,70),vy:-Math.sin(e.ang)*140+rand(-70,70),t:.35,m:.35,col:'#ffb347',s:3});
   if(e.wh<=0)e.wh=0;
  }
 }
};
const _bot=botAI;
botAI=function(e,dt){
 if(G&&G.ku&&e.rd&&!e.remote&&!e.dead){
  let tg=null,td=999;
  for(const o of G.ents)if(o!==e&&!o.dead&&vis(o,e.team)){const d=dist(o,e);if(d<td){td=d;tg=o;}}
  if(tg){
   if(e.sup>=100&&!e.wh&&td>100&&td<460)trySuper(e,e.ang,0);
   else if(!e.wh&&e.atkCd<=0&&e.ammo>=1&&td>140&&td<e.d.rng*.9&&los(e.x,e.y,tg.x,tg.y)){
    if(tryAttack(e,Math.atan2(tg.y-e.y,tg.x-e.x),td))e.atkCd=rand(.5,1);
   }
  }
 }
 return _bot.apply(this,arguments);
};

/* ---------- PRZYCISK ZEJDŹ I PASEK WHEELIE ---------- */
const _dc=drawControls;
drawControls=function(){
 _dc.apply(this,arguments);
 if(!G||!G.ku||!P||G.over||!P.rd||P.dead)return;
 if(mouseOn){tx(ctx,'F: zejdź z kukirina',W-95,H-34,12,'#19e6c1');return;}
 const b=db();
 ctx.fillStyle='#ff9a1f';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();
 ctx.lineWidth=4;ctx.strokeStyle='#14102b';ctx.stroke();
 ctx.font=Math.round(b.r*1.05)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText('🛴',b.x,b.y+2);
 tx(ctx,'ZEJDŹ',b.x,b.y+b.r+12,11,'#fff');
 if(P.sup>=100&&!P.wh)tx(ctx,'SUPER = WHEELIE',btn.sx,btn.sy-btn.sr-14,10,'#ffd93b');
};
const _hud=drawHUD;
drawHUD=function(){
 _hud.apply(this,arguments);
 if(!G||!G.ku||!P||!P.rd||P.dead||!(P.wh>0))return;
 const w=150,x=W/2-w/2,y=H-60;
 rr(ctx,x-3,y-3,w+6,16,7);ctx.fillStyle='#14102b';ctx.fill();
 rr(ctx,x,y,Math.max(6,w*P.wh/5),10,5);ctx.fillStyle='#ffb12a';ctx.fill();
 tx(ctx,'WHEELIE '+P.wh.toFixed(1)+' s',W/2,y-11,12,'#ffd93b');
};

/* ---------- WYBÓR SKINA ---------- */
const ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;z-index:255;background:rgba(10,5,30,.93);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;color:#fff;font-family:"Arial Black",Impact,sans-serif';
document.body.appendChild(ov);
function openPicker(){
 ov.innerHTML='';ov.style.display='flex';
 const t=document.createElement('div');t.style.cssText='font-size:24px;color:#ffd93b';t.textContent='🛴 SKINY KUKIRINA';ov.appendChild(t);
 const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center';ov.appendChild(row);
 SK.forEach((s,i)=>{
  const d=document.createElement('div');d.className='card'+(i===cur?' sel':'');
  d.style.cssText='padding:8px;min-width:130px;text-align:center;cursor:pointer';
  const cv2=document.createElement('canvas');cv2.width=140;cv2.height=80;cv2.style.cssText='width:130px;height:74px;display:block';
  const c=cv2.getContext('2d');c.save();c.scale(1.5,1.5);drawSc(c,47,27,0,true,BAT,i,false);c.restore();
  const n=document.createElement('div');n.style.cssText='margin-top:4px;font-size:14px';n.textContent=s.n+(i===cur?' ✔':'');
  d.appendChild(cv2);d.appendChild(n);
  d.onclick=()=>{cur=i;try{localStorage.setItem(KS,String(i));}catch(e){}openPicker();};
  row.appendChild(d);
 });
 const ok=document.createElement('button');ok.className='btn green small';ok.textContent='OK';ok.onclick=()=>{ov.style.display='none';};
 ov.appendChild(ok);
}
const g=document.getElementById('mgrid');
const live=()=>FORCE||Date.now()<END;
function addCard(){
 if(!g||!live()||g.querySelector('.kks'))return;
 const d=document.createElement('div');d.className='mc kks';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent='🎨';d.children[1].textContent='Skiny kukirina';
 d.children[2].textContent='Wybierz wygląd hulajnogi: klasyczny, niebieski, zielony albo czerwony.';
 d.children[3].textContent='kosmetyka';
 d.onclick=openPicker;
 g.appendChild(d);
}
if(g){new MutationObserver(addCard).observe(g,{childList:true});addCard();}
else if(live()){
 const mb=document.createElement('button');
 mb.className='btn blue small tl';mb.textContent='🛴 SKINY KUKIRINA';
 document.getElementById('menu').appendChild(mb);
 mb.onclick=openPicker;
}
})();
