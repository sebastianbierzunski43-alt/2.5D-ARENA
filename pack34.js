(function(){
if(window.__p34)return;window.__p34=1;
const K='brawlSkins2',PR=[0,300,400,500];
const NM=['','Robot','Duch','Kotek','Mikołaj'];
let SV={own:{},eq:{}};
try{Object.assign(SV,JSON.parse(localStorage.getItem(K)||'{}'));}catch(e){}
SV.own=SV.own||{};SV.eq=SV.eq||{};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(SV));}catch(e){}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const real=(id,k)=>(SV.own[id]||[]).includes(k);
const owns=(id,k)=>k===0||cheat()||real(id,k);

/* ---------- RYSOWANIE SKINÓW ---------- */
function drawSk2(c,x,y,d,ang,o,k){
 o=o||{};
 const s=o.s||1,r=d.r*s,f=!!o.flash,gx=Math.cos(ang),gy=Math.sin(ang);
 const F=v=>f?'#fff':v;
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3*s;
 const gun=()=>{
  if(d.id==='primo'){
   for(const q of[-1,1]){c.fillStyle=F('#d93a2a');c.beginPath();c.arc(-gy*q*r*.95+gx*r*.7,r*.4+gx*q*r*.95+gy*r*.7,r*.4,0,7);c.fill();c.stroke();}
   return;
  }
  c.lineWidth=10*s;c.beginPath();c.moveTo(gx*r*.2,r*.4+gy*r*.2);c.lineTo(gx*r*1.55,r*.4+gy*r*1.55);c.stroke();
  c.strokeStyle=F(d.gun);c.lineWidth=5.5*s;c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=3*s;
 };
 const eyes=(yy,sp,w,h)=>{
  if(f)return;
  for(const q of[-1,1]){
   const ex=q*r*sp+gx*r*.1,ey=yy+gy*r*.08;
   c.fillStyle='#fff';c.lineWidth=2*s;c.beginPath();c.ellipse(ex,ey,w,h,0,0,7);c.fill();c.stroke();
   c.fillStyle='#14102b';c.beginPath();c.arc(ex+gx*r*.06,ey+gy*r*.07,r*.08,0,7);c.fill();
  }
  c.lineWidth=3*s;
 };
 if(k===1){
  c.fillStyle=F('#9aa6b5');rr(c,-r*.8,-r*.05,r*1.6,r*1.05,r*.2);c.fill();c.stroke();
  c.fillStyle=F(d.col);c.fillRect(-r*.8,r*.35,r*1.6,r*.22);
  gun();
  c.fillStyle=F('#c9d3df');rr(c,-r*.72,-r*1.45,r*1.44,r*1.25,r*.2);c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-r*1.45);c.lineTo(0,-r*1.85);c.stroke();
  c.fillStyle=F('#ff4a4a');c.beginPath();c.arc(0,-r*1.9,r*.14,0,7);c.fill();c.stroke();
  if(!f){
   c.fillStyle='#14102b';rr(c,-r*.6,-r*1.1,r*1.2,r*.5,r*.1);c.fill();
   c.fillStyle=d.col;
   for(const q of[-1,1])c.fillRect(q*r*.28-r*.14+gx*r*.06,-r*.98+gy*r*.04,r*.28,r*.22);
  }
 }else if(k===2){
  c.translate(0,Math.sin(TIME*3)*r*.06);
  c.globalAlpha*=.93;
  c.beginPath();c.moveTo(-r*.95,r);c.lineTo(-r*.95,-r*.35);c.arc(0,-r*.35,r*.95,Math.PI,0);c.lineTo(r*.95,r);
  for(let i=0;i<4;i++){const x1=r*.95-i*r*.475,x2=x1-r*.475;c.quadraticCurveTo((x1+x2)/2,r+(i%2?-1:1)*r*.3,x2,r);}
  c.closePath();
  c.fillStyle=F('#f4f4ff');c.fill();c.stroke();
  c.fillStyle=F(d.col);c.fillRect(-r*.9,r*.15,r*1.8,r*.18);
  gun();
  if(!f){
   c.fillStyle='#14102b';
   for(const q of[-1,1]){c.beginPath();c.ellipse(q*r*.32+gx*r*.08,-r*.5+gy*r*.06,r*.17,r*.27,0,0,7);c.fill();}
   c.beginPath();c.ellipse(gx*r*.05,-r*.08,r*.16,r*.2,0,0,7);c.fill();
  }
 }else if(k===3){
  c.strokeStyle='#14102b';c.lineWidth=9*s;c.beginPath();c.moveTo(-gx*r*.6,r*.8);c.quadraticCurveTo(-gx*r*1.7,r*.9-gy*r*.9,-gx*r*1.2,-r*.2);c.stroke();
  c.strokeStyle=F(d.col);c.lineWidth=5*s;c.stroke();c.strokeStyle='#14102b';c.lineWidth=3*s;
  c.fillStyle=F(d.col);c.beginPath();c.ellipse(0,r*.4,r*.9,r*.8,0,0,7);c.fill();c.stroke();
  c.fillStyle=F('#fff3e0');c.beginPath();c.ellipse(0,r*.5,r*.5,r*.5,0,0,7);c.fill();
  gun();
  for(const q of[-1,1]){
   c.fillStyle=F(d.col);c.beginPath();c.moveTo(q*r*.75,-r*.7);c.lineTo(q*r*.6,-r*1.55);c.lineTo(q*r*.12,-r*1.05);c.closePath();c.fill();c.stroke();
   if(!f){c.fillStyle='#ffb3c8';c.beginPath();c.moveTo(q*r*.6,-r*.9);c.lineTo(q*r*.55,-r*1.3);c.lineTo(q*r*.3,-r*1.05);c.closePath();c.fill();}
  }
  c.fillStyle=F(d.col);c.beginPath();c.arc(0,-r*.4,r*.8,0,7);c.fill();c.stroke();
  if(!f){
   c.fillStyle='#fff3e0';c.beginPath();c.ellipse(0,-r*.12,r*.42,r*.3,0,0,7);c.fill();
   c.fillStyle='#ff7a9a';c.beginPath();c.arc(0,-r*.25,r*.1,0,7);c.fill();
   c.lineWidth=2*s;c.beginPath();
   for(const q of[-1,1]){c.moveTo(q*r*.25,-r*.12);c.lineTo(q*r*.85,-r*.2);c.moveTo(q*r*.25,-r*.06);c.lineTo(q*r*.85,-r*.02);}
   c.stroke();c.lineWidth=3*s;
  }
  eyes(-r*.55,.3,r*.15,r*.2);
 }else{
  c.fillStyle=F('#d62f2f');c.beginPath();c.ellipse(0,r*.4,r*.95,r*.8,0,0,7);c.fill();c.stroke();
  c.fillStyle=F('#2a1a1a');c.fillRect(-r*.9,r*.55,r*1.8,r*.2);
  c.fillStyle=F('#ffd93b');c.fillRect(-r*.14,r*.52,r*.28,r*.26);
  gun();
  c.fillStyle=F(d.skin);c.beginPath();c.arc(0,-r*.38,r*.78,0,7);c.fill();c.stroke();
  c.fillStyle=F('#fff');c.beginPath();c.ellipse(0,-r*.05,r*.62,r*.45,0,0,7);c.fill();c.stroke();
  eyes(-r*.55,.28,r*.15,r*.19);
  c.fillStyle=F('#d62f2f');c.beginPath();c.moveTo(-r*.8,-r*.75);c.lineTo(r*.15,-r*1.95);c.lineTo(r*.8,-r*.75);c.closePath();c.fill();c.stroke();
  c.fillStyle=F('#fff');rr(c,-r*.88,-r*.9,r*1.76,r*.28,r*.14);c.fill();c.stroke();
  c.beginPath();c.arc(r*.15,-r*1.98,r*.2,0,7);c.fill();c.stroke();
 }
 c.restore();
}

/* ---------- PODMIANA RYSOWANIA ---------- */
const _db=drawBrawler;
let cur=null;
const _de=drawEnt;
drawEnt=function(e){cur=e;try{_de(e);}finally{cur=null;}};
drawBrawler=function(c,x,y,d,ang,o){
 const k=cur?(cur===P?(SV.eq[d.id]|0):0):(SV.eq[d.id]|0);
 if(k&&owns(d.id,k))return drawSk2(c,x,y,d,ang,o,k);
 return _db.apply(this,arguments);
};

/* ---------- TOAST ---------- */
const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:210;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}
function pay(n){
 if(!window.__COIN){toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 if(window.__COIN.get()<n){toast('Za mało monet! Masz 🪙'+window.__COIN.get());return false;}
 window.__COIN.add(-n);return true;
}

/* ---------- SKLEP SKINY+ ---------- */
const sc=document.createElement('div');sc.id='sk2';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="k2back">◀</button><div class="h2 ol">SKINY+</div><div class="h2 ol" id="k2c" style="margin-left:auto"></div></div><div id="k2body" style="width:100%;max-width:900px;overflow:auto;max-height:84vh"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let ci=0;
function prev(cv,br,k){
 const c=cv.getContext('2d');c.clearRect(0,0,96,96);
 if(k&&owns(br.id,k))drawSk2(c,48,54,br,.4,{s:1.55},k);else _db(c,48,54,br,.4,{s:1.55});
}
function render(){
 if(!sc.classList.contains('on'))return;
 q('k2c').textContent='🪙 '+(window.__COIN?window.__COIN.get():0);
 const b=q('k2body');b.innerHTML='';
 const row=document.createElement('div');
 row.style.cssText='display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:10px';
 BR.forEach((br,i)=>{
  const d=document.createElement('div');d.className='card'+(i===ci?' sel':'');
  d.innerHTML='<canvas width="96" height="96"></canvas><div></div>';
  d.children[1].textContent=br.name;
  prev(d.querySelector('canvas'),br,SV.eq[br.id]|0);
  d.onclick=()=>{ci=i;render();};row.appendChild(d);
 });
 b.appendChild(row);
 const br=BR[ci],g=document.createElement('div');
 g.style.cssText='display:grid;grid-template-columns:repeat(5,1fr);gap:8px';
 for(let k=0;k<=4;k++){
  const own=owns(br.id,k),eq=(SV.eq[br.id]|0)===k,ev=k===4&&!own;
  const d=document.createElement('div');d.className='card'+(eq?' sel':'');
  d.innerHTML='<canvas width="96" height="96"></canvas><div></div><div></div>';
  d.children[1].textContent=k?NM[k]+' '+br.name:'Klasyczny';
  d.children[2].style.color=eq?'#14102b':'#ffd93b';
  d.children[2].textContent=eq?'✔ WYBRANY':own?'WYBIERZ':ev?'🎄 Wydarzenie':'🪙'+PR[k];
  if(ev)d.style.filter='grayscale(.6) brightness(.8)';
  prev(d.querySelector('canvas'),br,k);
  d.onclick=()=>{
   if(ev)return toast('Skin Mikołaj dostaniesz w wydarzeniu świątecznym');
   if(!own){if(!pay(PR[k]))return;(SV.own[br.id]=SV.own[br.id]||[]).push(k);}
   SV.eq[br.id]=k;save();try{buildSelect();}catch(e){}render();
  };
  g.appendChild(d);
 }
 b.appendChild(g);
}
q('k2back').onclick=()=>{state='menu';show('menu');};

/* ---------- API DLA SKRZYNEK I WYDARZEŃ ---------- */
window.__SKINS={
 has:(id,k)=>real(id,k),
 give:(id,k)=>{if(!real(id,k)){(SV.own[id]=SV.own[id]||[]).push(k);save();}render();}
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';mb.textContent='🎭 SKINY+';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{ci=sel;render();state='select';show('sk2');render();};
try{buildSelect();}catch(e){}
})();
