(function(){
if(window.__p41)return;window.__p41=1;
const KR='brawlRanks1',K1='brawlArenaSave1';
const RT=[0,20,40,60,80,100,120,140,160,180,220,260,300,340,380,420,460,500,550,600,650,700,750,800,850];
const MAXR=RT.length;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let SV=jget(KR,{ct:{}});SV.ct=SV.ct||{};
const save=()=>{try{localStorage.setItem(KR,JSON.stringify(SV));}catch(e){}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const tro=id=>cheat()?9999:(SV.ct[id]|0);
const rank=t=>{let r=1;for(let i=1;i<MAXR;i++)if(t>=RT[i])r=i+1;return r;};
const TIER=r=>r>=25?['#ff6a4a','#ffd93b']:r>=20?['#c56bff','#7a2bd0']:r>=15?['#5ad6ff','#2a62e0']:r>=10?['#ffd93b','#c98a1a']:r>=5?['#dfe4ea','#7b8794']:['#d99a6a','#7a4a22'];
function badge(r,sz){
 const c=TIER(r),d=document.createElement('div');
 d.textContent=r;
 d.style.cssText='width:'+sz+'px;height:'+sz+'px;border-radius:'+Math.round(sz*.28)+'px '+Math.round(sz*.28)+'px '+Math.round(sz*.55)+'px '+Math.round(sz*.55)+'px;background:linear-gradient('+c[0]+','+c[1]+');border:2px solid #14102b;color:#14102b;font:900 '+Math.round(sz*.52)+'px "Arial Black",Impact,sans-serif;display:flex;align-items:center;justify-content:center;flex:none;text-shadow:none';
 return d;
}

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* ---------- ODZNAKI NA WYBORZE POSTACI ---------- */
const _bs=buildSelect;
buildSelect=function(){
 _bs.apply(this,arguments);
 try{
  const cs=document.getElementById('cards').children;
  BR.forEach((b,i)=>{
   const c=cs[i];if(!c)return;
   const old=c.querySelector('.rkb');if(old)old.remove();
   const w=document.createElement('div');w.className='rkb';
   w.style.cssText='position:absolute;right:3px;bottom:20px;pointer-events:none';
   w.appendChild(badge(rank(tro(b.id)),20));
   c.style.position='relative';c.appendChild(w);
  });
 }catch(e){}
};

/* ---------- PUNKTY PO MECZU ---------- */
const rbox=document.createElement('div');
rbox.className='sub ol';rbox.style.cssText='color:#ffd93b;text-align:center';
document.getElementById('rs').after(rbox);
const _sr=showResult;
showResult=function(){
 rbox.textContent='';
 const before=jget(K1,{}).tr||0;
 _sr.apply(this,arguments);
 try{
  if(G&&P&&!G.rkd&&!G.vr&&!cheat()){
   G.rkd=true;
   const d=(jget(K1,{}).tr||0)-before,id=P.d.id,old=SV.ct[id]|0,nw=Math.max(0,old+d);
   SV.ct[id]=nw;save();
   const r0=rank(old),r1=rank(nw);
   rbox.textContent='🏅 '+P.d.name+': '+(d>=0?'+':'')+(nw-old)+' 🏆 (razem '+nw+') • ranga '+r1+(r1>r0?' ⬆️ NOWA RANGA!':'')+(r1>=MAXR?' (maks.)':'');
   try{buildSelect();}catch(e){}
  }
 }catch(e){}
};

/* ---------- EKRAN RANG ---------- */
const sc=document.createElement('div');sc.id='ranks';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="rkback">◀</button><div class="h2 ol">RANGI POSTACI</div></div><div class="sub ol" style="text-align:center;font-size:min(3.2vh,12px)">Ranga 1-25 zależy od pucharów postaci. Puchary rosną bez końca, a ranga kończy się na 25.</div><div id="rkgrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(34vh,190px),1fr));gap:8px;width:100%;max-width:940px;overflow:auto;max-height:76vh;padding:2px"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
function render(){
 if(!sc.classList.contains('on'))return;
 const g=document.getElementById('rkgrid');g.innerHTML='';
 const list=BR.slice().sort((a,b)=>tro(b.id)-tro(a.id));
 list.forEach(b=>{
  const t=tro(b.id),r=rank(t);
  const c=document.createElement('div');
  c.style.cssText='border:4px solid #14102b;border-radius:12px;background:linear-gradient(#4d7bff,#25409e);padding:6px 8px;display:flex;align-items:center;gap:8px;text-shadow:1px 1px 0 #14102b'+(t===0?';filter:saturate(.6) brightness(.85)':'');
  const cv=document.createElement('canvas');cv.width=96;cv.height=96;cv.style.cssText='width:50px;height:50px;flex:none';
  try{drawBrawler(cv.getContext('2d'),48,54,b,.4,{s:1.55});}catch(e){}
  const mid=document.createElement('div');mid.style.cssText='flex:1;min-width:0;display:flex;flex-direction:column;gap:3px';
  const n=document.createElement('div');n.style.cssText='font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif';n.textContent=b.name;
  const p=document.createElement('div');p.style.cssText='font:700 min(3.2vh,12px) Arial,sans-serif';p.textContent='🏆 '+t;
  const bar=document.createElement('div');bar.style.cssText='height:9px;background:#14102b;border-radius:5px;overflow:hidden';
  const fill=document.createElement('i');fill.style.cssText='display:block;height:100%;background:linear-gradient(#ffe27a,#ffb12a)';
  let txt;
  if(r>=MAXR){fill.style.width='100%';txt='MAKS. RANGA • puchary rosną dalej';}
  else{const prev=RT[r-1],nx=RT[r];fill.style.width=Math.round((t-prev)/(nx-prev)*100)+'%';txt='Do rangi '+(r+1)+': '+(nx-t)+' 🏆';}
  bar.appendChild(fill);
  const s=document.createElement('div');s.style.cssText='font:700 min(2.8vh,10px) Arial,sans-serif;opacity:.9';s.textContent=txt;
  mid.appendChild(n);mid.appendChild(p);mid.appendChild(bar);mid.appendChild(s);
  c.appendChild(cv);c.appendChild(mid);c.appendChild(badge(r,34));
  g.appendChild(c);
 });
}
document.getElementById('rkback').onclick=()=>{state='menu';show('menu');};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';mb.textContent='🏅 RANGI';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('ranks');render();};
try{buildSelect();}catch(e){}
})();
