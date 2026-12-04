(function(){
if(window.__p35)return;window.__p35=1;
const K='brawlBoxes1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const BX=[
 {k:'a',ic:'📦',n:'Arena Box',pr:60,co:[20,60],ps:[.45,100,300],sk:.05},
 {k:'m',ic:'🎁',n:'Medium Box',pr:150,co:[60,160],ps:[.6,300,600],sk:.12},
 {k:'b',ic:'💰',n:'Big Box',pr:350,co:[150,400],ps:[1,600,1200],sk:.35}
];
let SV=jget(K,null);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(SV));}catch(e){}};
if(!SV){SV={a:1,m:0,b:0};save();}
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const rn=(a,b)=>Math.round(a+Math.random()*(b-a));
const SN=['','Robot','Duch','Kotek'];

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:230;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* ---------- STYLE ---------- */
const st=document.createElement('style');
st.textContent='@keyframes bxs{0%,100%{transform:rotate(0) scale(1)}25%{transform:rotate(-14deg) scale(1.15)}75%{transform:rotate(14deg) scale(1.15)}}'+
'.bxc{flex:1 1 200px;max-width:260px;border:4px solid #14102b;border-radius:16px;background:linear-gradient(#4d7bff,#25409e);padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;text-shadow:1px 1px 0 #14102b}'+
'.bxi{font-size:min(14vh,60px)}.bxn{font:900 min(4.6vh,18px) "Arial Black",Impact,sans-serif;color:#ffd93b}';
document.head.appendChild(st);

/* ---------- OVERLAY OTWIERANIA ---------- */
const ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;z-index:220;background:rgba(10,5,30,.9);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;color:#fff;padding:20px;font-family:"Arial Black",Impact,sans-serif';
document.body.appendChild(ov);

/* ---------- EKRAN SKRZYNEK ---------- */
const sc=document.createElement('div');sc.id='boxes';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="bxback">◀</button><div class="h2 ol">SKRZYNKI</div><div class="h2 ol" id="bxc" style="margin-left:auto"></div></div><div id="bxrow" style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:100%;max-width:900px"></div><div class="sub ol" style="text-align:center;font-size:min(3.2vh,12px)">Skrzynki dostajesz za mecze. Możesz też je kupić za monety.</div>';
document.body.appendChild(sc);
const q=id=>document.getElementById(id);
function total(){return (SV.a|0)+(SV.m|0)+(SV.b|0);}
function render(){
 if(!sc.classList.contains('on'))return;
 q('bxc').textContent='🪙 '+(window.__COIN?window.__COIN.get():0);
 const r=q('bxrow');r.innerHTML='';
 BX.forEach(x=>{
  const d=document.createElement('div');d.className='bxc';
  const ic=document.createElement('div');ic.className='bxi';ic.textContent=x.ic;
  const n=document.createElement('div');n.className='bxn';n.textContent=x.n;
  const c=document.createElement('div');c.style.cssText='font:700 min(3.8vh,15px) Arial,sans-serif';c.textContent='Masz: '+(SV[x.k]|0);
  const o=document.createElement('button');o.className='btn green small';o.textContent='OTWÓRZ';o.onclick=()=>openBox(x);
  const b=document.createElement('button');b.className='btn blue small';b.textContent='KUP 🪙'+x.pr;b.onclick=()=>buy(x);
  [ic,n,c,o,b].forEach(e=>d.appendChild(e));r.appendChild(d);
 });
}
q('bxback').onclick=()=>{state='menu';show('menu');upd();};

function buy(x){
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować skrzynki');
 if(!window.__COIN)return toast('Brakuje linijki window.__COIN w pack4.js');
 if(window.__COIN.get()<x.pr)return toast('Za mało monet! Masz 🪙'+window.__COIN.get());
 window.__COIN.add(-x.pr);SV[x.k]=(SV[x.k]|0)+1;save();render();upd();
 toast('Kupiono: '+x.n);
}
function pool(){
 const a=[];
 BR.forEach(b=>[1,2,3].forEach(k=>{if(!(window.__SKINS&&window.__SKINS.has(b.id,k)))a.push([b.id,k]);}));
 return a;
}
function openBox(x){
 if(cheat())return toast('Wyłącz kod Quorek, żeby otwierać skrzynki');
 if(!(SV[x.k]>0))return toast('Nie masz skrzynki '+x.n);
 if(!window.__COIN)return toast('Brakuje linijki window.__COIN w pack4.js');
 SV[x.k]--;save();upd();render();
 const rw=[],c=rn(x.co[0],x.co[1]);
 window.__COIN.add(c);rw.push('🪙 '+c+' monet');
 if(window.__PASS&&Math.random()<x.ps[0]){const p=rn(x.ps[1],x.ps[2]);window.__PASS.add(p);rw.push('🎫 '+p+' pkt karnetu');}
 if(window.__SKINS&&Math.random()<x.sk){
  const pl=pool();
  if(pl.length){
   const s=pl[Math.random()*pl.length|0],b=BR.find(z=>z.id===s[0]);
   window.__SKINS.give(s[0],s[1]);rw.push('🎭 Nowy skin: '+SN[s[1]]+' '+b.name);
  }else{window.__COIN.add(150);rw.push('🪙 150 monet (masz już wszystkie skiny)');}
 }
 ov.innerHTML='';ov.style.display='flex';
 const ic=document.createElement('div');ic.style.cssText='font-size:90px;animation:bxs .5s infinite';ic.textContent=x.ic;
 ov.appendChild(ic);
 setTimeout(()=>{
  ov.innerHTML='';
  const t=document.createElement('div');t.style.cssText='font-size:30px;color:#ffd93b';t.textContent=x.n+' otwarta!';ov.appendChild(t);
  rw.forEach(s=>{const d=document.createElement('div');d.style.cssText='font:700 20px Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:12px;padding:6px 14px';d.textContent=s;ov.appendChild(d);});
  const ok=document.createElement('button');ok.className='btn green';ok.textContent='OK';ok.onclick=()=>{ov.style.display='none';render();};
  ov.appendChild(ok);
 },1500);
}

/* ---------- SKRZYNKI PO MECZU ---------- */
const rbx=document.createElement('div');rbx.className='sub ol';rbx.style.cssText='color:#8fd8ff;text-align:center';
$('#rs').after(rbx);
function drop(){
 let a=0,m=0,b=0;const R=Math.random;
 if(G.sd||G.sdc){
  const pl=G.place|0;
  if(pl===1){m=1;if(R()<.25)b=1;}
  else if(pl>=2&&pl<=3){a=1+(R()<.3?1:0);}
  else if(R()<.4)a=1;
 }else if(G.winner===P.team){a=1;if(R()<.3)m=1;if(R()<.08)b=1;}
 else if(G.winner===-1){if(R()<.5)a=1;}
 else if(R()<.4)a=1;
 SV.a+=a;SV.m+=m;SV.b+=b;save();upd();
 const t=[];
 if(a)t.push('📦 Arena Box x'+a);if(m)t.push('🎁 Medium Box x'+m);if(b)t.push('💰 Big Box x'+b);
 rbx.textContent=t.length?'Skrzynki: '+t.join(' • '):'';
}
const _sr=showResult;
showResult=function(){
 rbx.textContent='';
 _sr.apply(this,arguments);
 try{if(G&&P&&!G.boxd&&!G.vr){G.boxd=true;drop();}}catch(e){}
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
function upd(){mb.textContent='📦 SKRZYNKI ('+total()+')';}
mb.onclick=()=>{state='select';show('boxes');render();};
upd();
})();
