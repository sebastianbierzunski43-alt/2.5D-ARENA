(function(){
if(window.__p40)return;window.__p40=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KA='qAdmAuth1';
const RN={rare:'Rzadki',epic:'Epicki',secret:'Sekretny'},RC={rare:'#5aa9ff',epic:'#c56bff',secret:'#ffd93b'};
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const hdr=t=>{const h={'apikey':SB_KEY,'Content-Type':'application/json'};if(t)h['Authorization']='Bearer '+t;return h;};
async function tok(){
 let A=jget(KA,null);
 if(!A)throw new Error('Najpierw zaloguj się w 🌐 ONLINE');
 if(Date.now()>A.exp-60000){
  const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:hdr(),body:JSON.stringify({refresh_token:A.rt})});
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j)throw new Error('Sesja wygasła, zaloguj się w 🌐 ONLINE');
  A={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};
  localStorage.setItem(KA,JSON.stringify(A));
 }
 return A.at;
}
async function api(path,opt){
 const t=await tok();
 opt.headers=Object.assign(hdr(t),opt.headers||{});
 const r=await fetch(SB_URL+path,opt);
 let j=null;try{j=await r.json();}catch(e){}
 if(!r.ok){const m=(j&&(j.message||j.msg))||('HTTP '+r.status);throw new Error(/row-level|permission|42501/i.test(m)?'Brak uprawnień: to konto nie jest adminem':m);}
 return j;
}
function genCode(){
 let s='';
 while(s.length<16){const a=new Uint8Array(32);crypto.getRandomValues(a);for(const v of a)if(v<250&&s.length<16)s+=v%10;}
 return s;
}
const fmt=s=>s.replace(/(\d{4})(?=\d)/g,'$1 ');
function copy(s){try{navigator.clipboard.writeText(s).then(()=>toast('Skopiowano'),()=>prompt('Skopiuj:',s));}catch(e){prompt('Skopiuj:',s);}}

const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:250;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

const sc=document.createElement('div');sc.id='codes';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="cdback">◀</button><div class="h2 ol">KODY 16-CYFROWE</div></div><div id="cdbody" style="width:100%;max-width:640px;overflow:auto;max-height:84vh;display:flex;flex-direction:column;gap:10px"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const body=()=>document.getElementById('cdbody');
function el(t,css,txt,par){const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!==undefined&&txt!==null)x.textContent=txt;(par||body()).appendChild(x);return x;}
const TX='font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b';
function card(t){const c=el('div','background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px');el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b',t,c);return c;}
function bt(par,txt,cls,fn){const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,par);b.className='btn small '+cls;b.onclick=async()=>{try{await fn();}catch(e){toast(e.message||'Błąd');}};return b;}

let rar='rare',cnt=1,fresh=[];
async function render(){
 if(!sc.classList.contains('on'))return;
 body().innerHTML='';
 const g=card('GENERATOR');
 const row=el('div','display:flex;gap:6px;flex-wrap:wrap',null,g);
 Object.keys(RN).forEach(k=>{const b=bt(row,RN[k],'blue',()=>{rar=k;render();});if(rar===k)b.style.outline='3px solid '+RC[k];});
 el('div',TX+';font-size:min(3.2vh,12px);opacity:.85',rar==='rare'?'1 skin + 50-200 monet':rar==='epic'?'2 skiny + 150-500 monet':'3 skiny + 350-1000 monet',g);
 const n=el('input','font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px','',g);
 n.type='number';n.min=1;n.max=20;n.value=cnt;
 ['keydown','keyup'].forEach(ev=>n.addEventListener(ev,e=>e.stopPropagation()));
 bt(g,'🔑 GENERUJ KODY','green',async()=>{
  cnt=Math.max(1,Math.min(20,parseInt(n.value,10)||1));
  const rows=Array.from({length:cnt},()=>({code:genCode(),rarity:rar}));
  await api('/rest/v1/codes',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify(rows)});
  fresh=rows.map(r=>r.code);toast('Wygenerowano '+cnt+' kodów');render();
 });
 if(fresh.length){
  const f=card('NOWE KODY ('+RN[rar]+')');
  fresh.forEach(c=>{const r=el('div','display:flex;align-items:center;gap:8px',null,f);el('div',TX+';flex:1;font-family:monospace;font-size:min(4vh,16px)',fmt(c),r);bt(r,'KOPIUJ','blue',()=>copy(c));});
  bt(f,'KOPIUJ WSZYSTKIE','green',()=>copy(fresh.map(fmt).join('\n')));
 }
 const l=card('OSTATNIE KODY');
 try{
  const d=await api('/rest/v1/codes?select=code,rarity,used_by,used_at&order=created_at.desc&limit=60',{method:'GET'});
  if(!d||!d.length)el('div',TX,'Brak kodów.',l);
  (d||[]).forEach(x=>{
   const r=el('div','display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.3);border-radius:8px;padding:4px 8px;flex-wrap:wrap',null,l);
   el('div','font-weight:900;color:'+RC[x.rarity],RN[x.rarity],r);
   el('div',TX+';flex:1;font-family:monospace',fmt(x.code),r);
   el('div',TX+';font-size:min(3.2vh,12px)',x.used_by?'✅ użyty: '+x.used_by:'⏳ wolny',r);
   bt(r,'KOPIUJ','blue',()=>copy(x.code));
   if(!x.used_by)bt(r,'🗑️','red',async()=>{await api('/rest/v1/codes?code=eq.'+x.code,{method:'DELETE'});render();});
  });
 }catch(e){el('div',TX,'Nie udało się pobrać: '+e.message,l);}
}
document.getElementById('cdback').onclick=()=>{state='select';show('adm');};
const bar=document.querySelector('#adm .bar');
if(bar){
 const b=document.createElement('button');
 b.className='btn blue small';b.style.marginLeft='8px';b.textContent='🔑 KODY';
 b.onclick=()=>{state='select';show('codes');render();};
 bar.appendChild(b);
}
})();
