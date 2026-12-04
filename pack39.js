(function(){
if(window.__p39)return;window.__p39=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const K3='brawlArenaSave3',KF='brawlFriends1';
const CFG={rare:{n:'Rzadki',sk:1,co:[50,200],all:false},epic:{n:'Epicki',sk:2,co:[150,500],all:false},secret:{n:'Sekretny',sk:3,co:[350,1000],all:true}};
const CN=['','Złoty','Neon','Mroczny','Cukierkowy','Lodowy'],PN=['','Robot','Duch','Kotek'];
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const rn=(a,b)=>Math.round(a+Math.random()*(b-a));

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

const ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;z-index:245;background:rgba(10,5,30,.92);display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;color:#fff;padding:20px;font-family:"Arial Black",Impact,sans-serif';
document.body.appendChild(ov);
function result(title,list,rl){
 ov.innerHTML='';ov.style.display='flex';
 const t=document.createElement('div');t.style.cssText='font-size:28px;color:#ffd93b';t.textContent=title;ov.appendChild(t);
 list.forEach(s=>{const d=document.createElement('div');d.style.cssText='font:700 19px Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:12px;padding:6px 14px';d.textContent=s;ov.appendChild(d);});
 const ok=document.createElement('button');ok.className='btn green';ok.textContent='OK';
 ok.onclick=()=>{ov.style.display='none';if(rl)location.reload();};
 ov.appendChild(ok);
}

function pools(){
 const o=jget(K3,{}).own||{},c=[],p=[];
 BR.forEach(b=>{
  for(let k=1;k<=5;k++)if(!(o[b.id]||[]).includes(k))c.push({t:'c',id:b.id,k});
  if(window.__SKINS)for(let k=1;k<=3;k++)if(!window.__SKINS.has(b.id,k))p.push({t:'p',id:b.id,k});
 });
 return{c,p};
}
function apply(rar){
 const cf=CFG[rar],P=pools(),pool=cf.all?P.c.concat(P.p):P.c.slice();
 const o=jget(K3,{});o.own=o.own||{};
 const rw=[],co=rn(cf.co[0],cf.co[1]);let extra=0,rl=false;
 for(let i=0;i<cf.sk;i++){
  if(!pool.length){extra+=150;continue;}
  const s=pool.splice(Math.random()*pool.length|0,1)[0],b=BR.find(x=>x.id===s.id);
  if(s.t==='c'){
   const a=o.own[s.id]=o.own[s.id]||[];if(!a.includes(s.k))a.push(s.k);
   rl=true;rw.push('🎭 Skin '+CN[s.k]+' '+b.name);
  }else{window.__SKINS.give(s.id,s.k);rw.push('🎭 Skin '+PN[s.k]+' '+b.name);}
 }
 if(rl)try{localStorage.setItem(K3,JSON.stringify(o));}catch(e){}
 window.__COIN.add(co+extra);
 rw.unshift('🪙 '+co+' monet');
 if(extra)rw.push('🪙 +'+extra+' monet (masz już wszystkie skiny)');
 result('Kod '+cf.n+'!',rw,rl);
}
async function start(){
 if(cheat())return toast('Wyłącz kod Quorek, żeby wpisać kod');
 if(!window.__COIN)return toast('Brakuje linijki window.__COIN w pack4.js');
 const raw=prompt('Wpisz 16-cyfrowy kod:');
 if(raw===null)return;
 const code=raw.replace(/\D/g,'');
 if(code.length!==16)return toast('Kod ma 16 cyfr');
 toast('Sprawdzam...');
 let rar;
 try{
  const r=await fetch(SB_URL+'/rest/v1/rpc/redeem_code',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_qid:jget(KF,{}).id||'------'})});
  if(!r.ok)throw new Error('HTTP '+r.status);
  rar=await r.json();
 }catch(e){return toast('Błąd połączenia: '+e.message);}
 if(!rar||!CFG[rar])return toast('Kod nieprawidłowy lub już użyty');
 apply(rar);
}

const bar=document.querySelector('#sh .bar');
if(bar){
 bar.style.flexWrap='wrap';
 const b=document.createElement('button');
 b.className='btn blue small';b.style.cssText='font-size:min(3.8vh,13px);padding:.2em .6em';
 b.textContent='🔑 KOD';b.onclick=start;
 const c=document.getElementById('shc');
 bar.insertBefore(b,c);
}
})();
