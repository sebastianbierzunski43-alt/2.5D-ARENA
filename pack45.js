(function(){
if(window.__p45)return;window.__p45=1;
const KT='brawlTutDone1';
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
let mouse=false;
window.addEventListener('pointerdown',e=>{mouse=e.pointerType==='mouse';},true);
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouse=true;},true);

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

const ST=[
['RUCH','Przesuń lewy kciuk po ekranie, żeby biegać. (PC: WASD)'],
['ATAK','Dotknij czerwony przycisk. Gra sama celuje w najbliższego wroga. (PC: lewy przycisk myszy)'],
['CELOWANIE','Trafij manekina 3 razy. Możesz też przeciągnąć czerwony przycisk, żeby celować samemu.'],
['KRZAKI','Wejdź w krzak i zostań w nim chwilę. Wrogowie nie widzą Cię w krzakach.'],
['KLEJNOTY','Zbierz 3 klejnoty. W trybie Zbiór klejnotów wygrywa drużyna, która zbierze 10 i utrzyma je 15 s.'],
['SUPER','Super jest naładowany! Dotknij żółtej gwiazdki. (PC: E lub prawy przycisk myszy)']
];

/* ---------- BUDOWA ARENY ---------- */
function build(tut){
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Trening działa tylko offline');
 initAudio();
 const A=ARENAS[Math.min(arenaSel|0,2)]||ARENAS[0];
 G={A,grid:genMap(A),ents:[],bullets:[],gems:[],fx:[],txt:[],zones:[],time:9999,count:0,gemT:1e9,ctd:[15,15],over:false,overT:0,winner:-1,cx:0,cy:0,
  tr:true,vr:[],awarded:true,awarded2:true,passd:true,boxd:true,lbd:true,evd:true,rkd:true,trBots:false,trFree:!tut,tut:null,msg:'',msgT:0};
 for(let y=3;y<=12;y++)for(let x=1;x<=16;x++)G.grid[y][x]=0;
 for(const p of[[4,6],[5,6],[4,7],[5,7]])G.grid[p[1]][p[0]]=2;
 const me=mkEnt(0,0,sel,true);G.ents.push(me);
 const pos=tut?[[560,330]]:[[560,330],[680,230],[680,430],[800,330]];
 pos.forEach((p,i)=>{
  const d=mkEnt(1,i%3,i%BR.length,false);
  d.dummy=true;d.x=d.sx=p[0];d.y=d.sy=p[1];d.max=d.hp=12000;d.ang=Math.PI;
  G.ents.push(d);
 });
 P=me;G.cx=P.x-W/S/2;G.cy=P.y-CAM_H/2;
 if(tut)G.tut={s:0,x0:P.x,y0:P.y,shots:0,hits:0,sups:0,bt:0,g0:0};
 aim.on=false;joy.on=false;joy.x=joy.y=0;
 state='play';show(null);
}
const startTr=()=>build(false),startTut=()=>build(true);

/* ---------- KROKI TUTORIALU ---------- */
function go(){
 const T=G.tut;T.s++;
 if(T.s===4){T.g0=P.gt;[[430,450],[480,500],[530,450]].forEach(p=>G.gems.push({x:p[0],y:p[1],vx:0,vy:0,age:1}));}
 if(T.s===5){G.gems.length=0;P.sup=100;T.sups=0;}
 if(T.s>=ST.length)finish();
}
function finish(){
 G.tut=null;G.trFree=true;
 let m='Tutorial ukończony!';
 if(localStorage.getItem(KT)!=='1'&&!cheat()&&window.__COIN){
  window.__COIN.add(100);try{localStorage.setItem(KT,'1');}catch(e){}m+=' +100 🪙';
 }
 G.msg=m;G.msgT=5;
}
function tutStep(dt){
 const T=G.tut,s=T.s;
 if(s===0){if(Math.hypot(P.x-T.x0,P.y-T.y0)>220)go();}
 else if(s===1){if(T.shots>=2)go();}
 else if(s===2){if(T.hits>=3)go();}
 else if(s===3){if(tileAt(P.x,P.y)===2){T.bt+=dt;if(T.bt>.6)go();}else T.bt=0;}
 else if(s===4){if(P.gt-T.g0>=3)go();}
 else if(s===5){if(T.sups>=1)go();}
}

/* ---------- LICZNIKI ---------- */
const _ta=tryAttack;
tryAttack=function(e){const r=_ta.apply(this,arguments);if(r&&G&&G.tut&&e===P)G.tut.shots++;return r;};
const _ts=trySuper;
trySuper=function(e){const r=_ts.apply(this,arguments);if(r&&G&&G.tut&&e===P)G.tut.sups++;return r;};
const _h=hurt;
hurt=function(e,dmg,src){const r=_h.apply(this,arguments);if(G&&G.tut&&src===P&&e&&e.dummy)G.tut.hits++;return r;};

const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||!G.tr||G.over||!P)return;
 P.ammo=3;if(G.trFree)P.sup=100;
 if(G.msgT>0)G.msgT-=dt;
 for(const e of G.ents)if(e.dummy&&e.dead&&e.rs>1.5)e.rs=1.5;
 if(G.tut)tutStep(dt);
};
const _bot=botAI;
botAI=function(e,dt){
 if(G&&G.tr&&e.dummy&&!G.trBots)return;
 return _bot.apply(this,arguments);
};
const _dm=drawMine;
drawMine=function(){if(G&&G.tr)return;return _dm.apply(this,arguments);};

/* ---------- RYSOWANIE ---------- */
const _db=drawBushes;
drawBushes=function(a,b,c,d){
 _db.apply(this,arguments);
 if(G&&G.tut&&G.tut.s===3){
  ctx.save();ctx.strokeStyle='#ffd93b';ctx.lineWidth=4;ctx.setLineDash([10,8]);
  ctx.beginPath();ctx.arc(250,350,62+Math.sin(TIME*5)*5,0,7);ctx.stroke();ctx.restore();
 }
};
function wrap(s,w,sz){
 ctx.font='900 '+sz+'px "Arial Black",Impact,sans-serif';
 const out=[];let l='';
 for(const wd of s.split(' ')){const t=l?l+' '+wd:wd;if(ctx.measureText(t).width>w&&l){out.push(l);l=wd;}else l=t;}
 if(l)out.push(l);return out;
}
function ring(x,y,r){
 ctx.save();ctx.strokeStyle='#ffd93b';ctx.lineWidth=5;
 ctx.beginPath();ctx.arc(x,y,r+6+Math.sin(TIME*6)*4,0,7);ctx.stroke();ctx.restore();
}
const _hud=drawHUD;
drawHUD=function(){
 if(!G||!G.tr)return _hud.apply(this,arguments);
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(btn.px,btn.py,btn.pr,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(btn.px-6,btn.py-7,4,14);ctx.fillRect(btn.px+2,btn.py-7,4,14);
 const T=G.tut;
 if(T){
  const bw=Math.min(W-230,560),x=W/2-bw/2,y=8,lines=wrap(ST[T.s][1],bw-24,13),h=36+lines.length*17;
  rr(ctx,x,y,bw,h,14);ctx.fillStyle='rgba(20,16,43,.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffd93b';ctx.stroke();
  tx(ctx,'KROK '+(T.s+1)+'/'+ST.length+' • '+ST[T.s][0],W/2,y+16,14,'#ffd93b');
  lines.forEach((l,i)=>tx(ctx,l,W/2,y+37+i*17,13,'#fff'));
  if(!mouse){
   const R=btn.ar*.95;
   if(T.s===0)ring(btn.jx,btn.jy,R);
   if(T.s===1||T.s===2)ring(btn.ax,btn.ay,btn.ar);
   if(T.s===5)ring(btn.sx,btn.sy,btn.sr);
  }
 }else{
  tx(ctx,'TRENING',W/2,26,17,'#ffd93b');
  tx(ctx,'Pauza: manekiny, boty, zmiana postaci',W/2,46,11,'#fff');
 }
 if(G.msgT>0)tx(ctx,G.msg,W/2,H*.32,26,'#ffd93b');
};

/* ---------- MENU PAUZY ---------- */
const row=document.querySelector('#pause .row');
if(row){row.style.flexWrap='wrap';row.style.justifyContent='center';}
const mkb=(t,fn)=>{const b=document.createElement('button');b.className='btn blue';b.style.cssText='font-size:min(5vh,20px);display:none';b.textContent=t;b.onclick=fn;if(row)row.appendChild(b);return b;};
const b1=mkb('🎯 ODNÓW MANEKINY',()=>{
 if(!G||!G.tr)return;
 for(const e of G.ents)if(e.dummy){if(e.dead)respawn(e);else e.hp=e.max;}
 toast('Manekiny odnowione');
});
const b2=mkb('',()=>{if(!G||!G.tr)return;G.trBots=!G.trBots;upd();});
const b3=mkb('🧍 ZMIEŃ POSTAĆ',()=>{if(!G||!G.tr)return;G=null;state='select';show('sel');});
function upd(){
 const on=!!(G&&G.tr);
 b1.style.display=b2.style.display=b3.style.display=on?'':'none';
 if(on)b2.textContent='🤖 BOTY: '+(G.trBots?'WŁ':'WYŁ');
}
const _p=pauseGame;
pauseGame=function(){_p.apply(this,arguments);upd();};

/* ---------- WEJŚCIE: karty w zakładce TRYBY ---------- */
const g=document.getElementById('mgrid');
function addCards(){
 if(!g||g.querySelector('.trc'))return;
 [['🎓','Tutorial','Krok po kroku: ruch, atak, krzaki, klejnoty i super. Nagroda 100 monet (raz).','6 kroków • sam na arenie',startTut],
  ['🎯','Arena treningowa','Manekiny do bicia, nieskończona amunicja i super. Bez nagród.','sam na arenie',startTr]].forEach(x=>{
  const d=document.createElement('div');d.className='mc trc';
  d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
  d.children[0].textContent=x[0];d.children[1].textContent=x[1];d.children[2].textContent=x[2];d.children[3].textContent=x[3];
  d.onclick=x[4];g.appendChild(d);
 });
}
if(g){new MutationObserver(addCards).observe(g,{childList:true});addCards();}
else{
 const mb=document.createElement('button');
 mb.className='btn blue small tl';mb.textContent='🎓 TRENING';
 document.getElementById('menu').appendChild(mb);
 mb.onclick=()=>{if(confirm('OK = Tutorial, Anuluj = Arena treningowa'))startTut();else startTr();};
}
})();
