(function(){
if(window.__p42)return;window.__p42=1;
const find=re=>[...document.querySelectorAll('#menu button')].find(b=>re.test(b.textContent));
const hide=b=>{if(b)b.style.setProperty('display','none','important');};
const skB=find(/SKINY\+/),rkB=find(/RANGI/),upB=find(/ULEPSZENIA/);
hide(skB);hide(rkB);

function tab(bar,txt,fn,on,before){
 const b=document.createElement('button');
 b.className='btn blue small';
 b.style.cssText='font-size:min(3.8vh,13px);padding:.2em .6em';
 b.textContent=txt;
 if(on)b.style.outline='3px solid #ffd93b';
 else b.onclick=fn;
 if(before)bar.insertBefore(b,before);else bar.appendChild(b);
 return b;
}
const go=(id,clickId)=>()=>{state='select';show(id);const c=document.getElementById(clickId);if(c)c.click();};

/* ---------- SKLEP: zakładka SKINY+ ---------- */
const shBar=document.querySelector('#sh .bar'),shpn=document.getElementById('shpn');
if(shBar&&shpn&&skB){
 const b=document.createElement('button');
 b.className='btn blue small';b.textContent='🎭 SKINY+';
 b.onclick=()=>skB.click();
 shpn.after(b);
}

/* ---------- EKRAN SKINY+: zakładki sklepu ---------- */
const skBar=document.querySelector('#sk2 .bar');
if(skBar){
 const back=document.getElementById('k2back'),ttl=[...skBar.children].find(x=>x!==back&&x.classList.contains('h2')&&x.id!=='k2c'),coins=document.getElementById('k2c');
 if(ttl)ttl.style.display='none';
 tab(skBar,'SKINY',go('sh','shsk'),false,coins);
 tab(skBar,'EMOTKI',go('sh','shpn'),false,coins);
 tab(skBar,'🎭 SKINY+',null,true,coins);
}

/* ---------- ULEPSZENIA: przycisk RANGI ---------- */
const upBar=document.querySelector('#up .bar');
if(upBar&&rkB)tab(upBar,'🏅 RANGI',()=>rkB.click(),false,document.getElementById('upcoins'));

/* ---------- EKRAN RANG: zakładki ---------- */
const rkBar=document.querySelector('#ranks .bar');
if(rkBar&&upB){
 const back=document.getElementById('rkback'),ttl=[...rkBar.children].find(x=>x!==back&&x.classList.contains('h2'));
 if(ttl)ttl.style.display='none';
 tab(rkBar,'⭐ ULEPSZENIA',()=>upB.click(),false);
 tab(rkBar,'🏅 RANGI',null,true);
}

/* ---------- RANGA W PANELU ULEPSZEŃ ---------- */
const RT=[0,20,40,60,80,100,120,140,160,180,220,260,300,340,380,420,460,500,550,600,650,700,750,800,850];
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const rank=t=>{let r=1;for(let i=1;i<RT.length;i++)if(t>=RT[i])r=i+1;return r;};
function rinfo(){
 const info=document.getElementById('upinfo');
 if(!info||info.querySelector('.rkl'))return;
 const nm=info.querySelector('.nm');if(!nm)return;
 const txt=nm.textContent.trim();
 const b=BR.slice().sort((a,c)=>c.name.length-a.name.length).find(x=>txt.indexOf(x.name)===0);
 if(!b)return;
 const ch=localStorage.getItem('brawlCheatOn')==='1';
 const t=ch?9999:((jget('brawlRanks1',{}).ct||{})[b.id]|0),r=rank(t);
 const d=document.createElement('div');
 d.className='rkl';
 d.style.cssText='margin-top:4px;font:700 min(3.2vh,13px) Arial,sans-serif;color:#8fd8ff';
 d.textContent='🏅 Ranga '+r+'/25 • 🏆 '+t+(r<25?' • do rangi '+(r+1)+': '+(RT[r]-t):' • maks.');
 nm.after(d);
}
const info=document.getElementById('upinfo');
if(info){new MutationObserver(rinfo).observe(info,{childList:true});rinfo();}
})();
