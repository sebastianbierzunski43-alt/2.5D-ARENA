(function(){
if(window.__p36)return;window.__p36=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KK='brawlKills1',KL='brawlLbSent',K1='brawlArenaSave1',KF='brawlFriends1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const kills=()=>parseInt(localStorage.getItem(KK)||'0',10)||0;
const H={'apikey':SB_KEY,'Content-Type':'application/json'};
const me=()=>{const f=jget(KF,{});return{id:f.id||'',name:String(f.name||'Gracz').slice(0,16)};};

async function submit(){
 if(cheat())return;
 const m=me();if(!/^[A-Z0-9]{6}$/.test(m.id))return;
 const tr=Math.max(0,Math.min(100000,jget(K1,{}).tr||0)),k=Math.min(1000000,kills());
 const sig=[m.id,m.name,tr,k].join('|');
 if(localStorage.getItem(KL)===sig)return;
 try{
  const r=await fetch(SB_URL+'/rest/v1/leaderboard?on_conflict=qid',{method:'POST',headers:Object.assign({},H,{'Prefer':'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({qid:m.id,nick:m.name,trophies:tr,kills:k,updated_at:new Date().toISOString()})});
  if(r.ok)localStorage.setItem(KL,sig);
 }catch(e){}
}

/* ---------- ZABÓJSTWA PO MECZU ---------- */
const _sr=showResult;
showResult=function(){
 _sr.apply(this,arguments);
 try{
  if(G&&P&&!G.lbd&&!G.vr){
   G.lbd=true;
   try{localStorage.setItem(KK,String(kills()+(P.kills|0)));}catch(e){}
   setTimeout(submit,1500);
  }
 }catch(e){}
};

/* ---------- EKRAN ---------- */
const sc=document.createElement('div');sc.id='lb';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="lbback">◀</button><button class="btn blue small" id="lbt">🏆 PUCHARY</button><button class="btn blue small" id="lbk">☠️ ZABÓJSTWA</button></div><div id="lbs" class="sub ol" style="text-align:center;font-size:min(3.4vh,13px)"></div><div id="lbl" style="width:100%;max-width:640px;overflow:auto;max-height:76vh;display:flex;flex-direction:column;gap:4px"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let tab=0,busy=false;

function row(par,rank,nick,val,mine){
 const r=document.createElement('div');
 r.style.cssText='display:flex;align-items:center;gap:8px;border:3px solid #14102b;border-radius:10px;padding:4px 10px;background:'+(mine?'rgba(76,217,100,.35)':'rgba(0,0,0,.35)');
 const a=document.createElement('div');a.style.cssText='width:2.4em;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif;color:#ffd93b';a.textContent=rank;
 const b=document.createElement('div');b.style.cssText='flex:1;font:700 min(3.8vh,15px) Arial,sans-serif;text-shadow:1px 1px 0 #14102b;overflow:hidden;white-space:nowrap;text-overflow:ellipsis';b.textContent=nick;
 const c=document.createElement('div');c.style.cssText='font:900 min(4vh,16px) "Arial Black",Impact,sans-serif';c.textContent=val;
 r.appendChild(a);r.appendChild(b);r.appendChild(c);par.appendChild(r);
}
async function load(){
 if(busy)return;busy=true;
 q('lbt').style.outline=tab===0?'3px solid #ffd93b':'none';
 q('lbk').style.outline=tab===1?'3px solid #ffd93b':'none';
 const box=q('lbl');box.innerHTML='';q('lbs').textContent='Ładowanie...';
 try{
  await submit();
  const col=tab===0?'trophies':'kills';
  const r=await fetch(SB_URL+'/rest/v1/leaderboard?select=qid,nick,trophies,kills&order='+col+'.desc,updated_at.asc&limit=50',{headers:H});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const d=await r.json(),m=me();
  box.innerHTML='';
  if(!d.length)q('lbs').textContent='Brak wyników. Zagraj mecz, żeby się pojawić.';
  else q('lbs').textContent='Top '+d.length+' graczy';
  let found=false;
  d.forEach((x,i)=>{
   const mine=x.qid===m.id;if(mine)found=true;
   row(box,i<3?['🥇','🥈','🥉'][i]:'#'+(i+1),String(x.nick||'Gracz').slice(0,16)+(mine?' (Ty)':''),tab===0?'🏆 '+x.trophies:'☠️ '+x.kills,mine);
  });
  if(!found&&m.id){
   const sp=document.createElement('div');sp.style.cssText='text-align:center;opacity:.7';sp.textContent='•••';box.appendChild(sp);
   row(box,'—',m.name+' (Ty)',tab===0?'🏆 '+(jget(K1,{}).tr||0):'☠️ '+kills(),true);
  }
 }catch(e){q('lbs').textContent='Nie udało się pobrać rankingu: '+(e.message||'błąd');}
 busy=false;
}
q('lbt').onclick=()=>{tab=0;load();};
q('lbk').onclick=()=>{tab=1;load();};
q('lbback').onclick=()=>{state='menu';show('menu');};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';mb.textContent='🏅 RANKING';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('lb');load();};
})();
