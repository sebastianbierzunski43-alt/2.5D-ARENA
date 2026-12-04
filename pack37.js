(function(){
if(window.__p37)return;window.__p37=1;
const FORCE=false; /* true = test wydarzenia przed 18 grudnia */
const START=new Date(2026,11,18,0,0,0).getTime();
const END=new Date(2027,0,8,0,0,0).getTime();
const KE='brawlEvent1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let EV=jget(KE,{fl:0,t:{},d:{}});
EV.t=EV.t||{};EV.d=EV.d||{};
const save=()=>{try{localStorage.setItem(KE,JSON.stringify(EV));}catch(e){}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const pre=()=>!FORCE&&Date.now()<START;
const ds=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const dayN=()=>{const d=new Date();return {m:d.getMonth()+1,d:d.getDate()};};
const T=[
{n:40,c:100},{n:80,p:500},{n:120,c:150},{n:160,s:'colt'},{n:200,c:200},
{n:250,p:1000},{n:300,c:250},{n:350,s:'shelly'},{n:400,c:300},{n:450,p:1500},
{n:500,s:'poco'},{n:550,c:400},{n:600,s:'bull'},{n:650,c:500},{n:700,all:1,c:1000}
];

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:240;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

/* ---------- STYLE ---------- */
const st=document.createElement('style');
st.textContent='@keyframes evf{0%{transform:translateY(-10vh) translateX(0);opacity:0}10%{opacity:.9}100%{transform:translateY(110vh) translateX(30px);opacity:.2}}'+
'#evsnow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}.evs{position:absolute;top:-8%;color:#fff;animation:evf linear infinite}'+
'#evlist{display:flex;gap:10px;width:100%;max-width:960px;overflow-x:auto;padding:10px 4px 14px;-webkit-overflow-scrolling:touch}'+
'.evc{flex:none;width:min(24vh,104px);border:4px solid #14102b;border-radius:14px;background:linear-gradient(#4d7bff,#25409e);display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;text-align:center;text-shadow:1px 1px 0 #14102b;cursor:pointer}'+
'.evc.lk{filter:grayscale(.85) brightness(.7)}.evc.dn{background:linear-gradient(#3a9a4a,#1f5a2a)}.evc.can{background:linear-gradient(#ffd93b,#ff9a1f);color:#14102b;text-shadow:none}'+
'.evt{font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif}.evr{min-height:min(14vh,66px);display:flex;align-items:center;justify-content:center;font:700 min(3.4vh,12px)/1.25 Arial,sans-serif}';
document.head.appendChild(st);

/* ---------- ŚNIEG W LOBBY ---------- */
const menu=document.getElementById('menu');
let sn=null;
function lobbySnow(){
 if(!menu)return;
 if(act()&&!sn){
  sn=document.createElement('div');sn.id='evsnow';
  for(let i=0;i<22;i++){
   const s=document.createElement('span');s.className='evs';s.textContent='❄';
   s.style.left=(Math.random()*98)+'%';s.style.fontSize=(10+Math.random()*18)+'px';
   s.style.animationDuration=(7+Math.random()*9)+'s';s.style.animationDelay=(-Math.random()*14)+'s';
   sn.appendChild(s);
  }
  menu.insertBefore(sn,menu.firstChild);
 }else if(!act()&&sn){sn.remove();sn=null;}
}

/* ---------- ŚNIEG W MECZU ---------- */
const fl=[];for(let i=0;i<45;i++)fl.push({x:Math.random(),y:Math.random(),r:1.5+Math.random()*2.5,s:.05+Math.random()*.1,w:Math.random()*6});
let lt=performance.now();
const _hud=drawHUD;
drawHUD=function(){
 _hud.apply(this,arguments);
 if(!act()||!G)return;
 const now=performance.now(),dt=Math.min(.05,(now-lt)/1000);lt=now;
 ctx.save();ctx.fillStyle='rgba(255,255,255,.8)';
 for(const f of fl){
  f.y+=f.s*dt*6;f.w+=dt*2;if(f.y>1.05){f.y=-.05;f.x=Math.random();}
  ctx.beginPath();ctx.arc((f.x+Math.sin(f.w)*.01)*W,f.y*H,f.r,0,7);ctx.fill();
 }
 ctx.restore();
};

/* ---------- NAGRODY ---------- */
function lbl(n){
 const a=[];
 if(n.c)a.push('🪙 '+n.c);
 if(n.p)a.push('🎫 '+n.p+' pkt');
 if(n.s){const b=BR.find(x=>x.id===n.s);a.push('🎅 Skin Mikołaj: '+(b?b.name:n.s));}
 if(n.all)a.push('🎅 Mikołaj dla wszystkich postaci');
 return a.join(' + ');
}
function give(n){
 if(n.c&&!window.__COIN){toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 if(n.p&&!window.__PASS){toast('Brakuje pack12.js (karnet)');return false;}
 if((n.s||n.all)&&!window.__SKINS){toast('Brakuje pack34.js (skiny)');return false;}
 if(n.c)window.__COIN.add(n.c);
 if(n.p)window.__PASS.add(n.p);
 if(n.s&&BR.some(b=>b.id===n.s))window.__SKINS.give(n.s,4);
 if(n.all)BR.forEach(b=>window.__SKINS.give(b.id,4));
 return true;
}
function canClaim(){
 if(!act()){toast(pre()?'Wydarzenie jeszcze się nie zaczęło':'Wydarzenie się zakończyło');return false;}
 if(cheat()){toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 return true;
}

/* ---------- EKRAN ---------- */
const sc=document.createElement('div');sc.id='ev';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="evback">◀</button><div class="h2 ol">🎄 ZIMOWE WYDARZENIE</div><div class="h2 ol" id="evfl" style="margin-left:auto"></div></div>'+
'<div class="sub ol" id="evinfo" style="text-align:center;font-size:min(3.6vh,14px)"></div>'+
'<button class="btn green small" id="evdaily"></button><div id="evlist"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
function el(t,c,x,p){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;if(p)p.appendChild(e);return e;}
const dayLeft=ms=>Math.max(1,Math.ceil(ms/86400000));

function render(){
 if(!sc.classList.contains('on'))return;
 q('evfl').textContent='❄️ '+EV.fl;
 let info;
 if(pre())info='Wydarzenie startuje 18 grudnia (za '+dayLeft(START-Date.now())+' dni). Zbieraj płatki ❄️ grając mecze.';
 else if(act())info='Do końca zostało '+dayLeft(END-Date.now())+' dni. Wygrana = 25 ❄️, mecz = 12 ❄️.';
 else info='Wydarzenie się zakończyło. Do zobaczenia za rok!';
 q('evinfo').textContent=info;
 const dd=q('evdaily'),done=!!EV.d[ds()];
 const n=dayN(),amt=(n.m===12&&n.d===24)?500:(n.m===12&&n.d===31)?300:100;
 dd.textContent=done?'🎁 Prezent odebrany (wróć jutro)':'🎁 PREZENT DNIA: 🪙'+amt;
 dd.style.opacity=done||!act()?.6:1;
 dd.onclick=()=>{
  if(!canClaim()||EV.d[ds()])return;
  if(!give({c:amt}))return;
  EV.d[ds()]=1;save();toast('Odebrano 🪙'+amt);render();
 };
 const box=q('evlist');box.innerHTML='';let focus=null;
 T.forEach((t,i)=>{
  const reached=EV.fl>=t.n,done=!!EV.t[i],can=reached&&!done&&act();
  const d=el('div','evc'+(can?' can':'')+(done?' dn':'')+(!reached?' lk':''),undefined,box);
  el('div','evt','❄️ '+t.n,d);
  el('div','evr',lbl(t),d);
  el('div','evt',done?'✔ ODEBRANO':can?'ODBIERZ':reached?'—':'🔒',d);
  d.onclick=()=>{
   if(done)return;
   if(!reached)return toast('Potrzeba '+t.n+' ❄️ (masz '+EV.fl+')');
   if(!canClaim())return;
   if(!give(t))return;
   EV.t[i]=1;save();toast('Odebrano: '+lbl(t));render();
  };
  if(can&&!focus)focus=d;
 });
 setTimeout(()=>{try{if(focus)box.scrollLeft=Math.max(0,focus.offsetLeft-box.clientWidth/2);}catch(e){}},0);
}
q('evback').onclick=()=>{state='menu';show('menu');};

/* ---------- PŁATKI PO MECZU ---------- */
const rf=el('div','sub ol','');rf.style.cssText='color:#bfe9ff;text-align:center';
document.getElementById('rs').after(rf);
const _sr=showResult;
showResult=function(){
 rf.textContent='';
 _sr.apply(this,arguments);
 try{
  if(act()&&G&&P&&!G.evd&&!G.vr){
   G.evd=true;
   const win=G.sd||G.sdc?(G.place|0)===1:G.winner===P.team;
   const n=win?25:12;
   EV.fl+=n;save();upd();
   rf.textContent='🎄 +'+n+' płatków ❄️ (razem '+EV.fl+')';
  }
 }catch(e){}
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','btn blue small tl');
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
function upd(){
 if(Date.now()>=END&&!FORCE){mb.style.display='none';return;}
 mb.style.display='';
 mb.textContent=pre()?'🎄 ŚWIĘTA za '+dayLeft(START-Date.now())+' dni':'🎄 WYDARZENIE ❄️'+EV.fl;
 lobbySnow();
}
mb.onclick=()=>{state='select';show('ev');render();};
upd();setInterval(upd,60000);
})();
