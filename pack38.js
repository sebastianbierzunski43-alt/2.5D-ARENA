(function(){
if(window.__p38)return;window.__p38=1;
const menu=document.getElementById('menu');
if(!menu)return;
const NT=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
const RE=/^(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)\s*([\s\S]*)$/u;
const SH=[[/TRYBY/,'Tryby'],[/ALEJA/,'Puchary'],[/ULEPSZENIA/,'Ulepszenia'],[/SKINY\+/,'Skiny+'],[/SKINY I EMOTKI/,'Sklep'],[/SKRZYNKI/,'Skrzynki'],[/MAP MAKER/,'Mapy'],[/RANKING/,'Ranking'],[/KARNET/,'Karnet'],[/ŚWIĘTA|WYDARZENIE/,'Święta'],[/PROFIL/,'Profil'],[/QUOREK ID/,'Quorek ID'],[/ZNAJOMI/,'Znajomi'],[/TŁO/,'Tło'],[/KONTO/,'Konto']];
const LO=[/TRYBY/,/ALEJA/,/ULEPSZENIA/,/SKINY\+/,/SKINY I EMOTKI/,/SKRZYNKI/,/KARNET/];
const RO=[/ZNAJOMI/,/RANKING/,/PROFIL/,/QUOREK ID/,/MAP MAKER/,/ŚWIĘTA|WYDARZENIE/,/TŁO/];

const st=document.createElement('style');
st.textContent=
'#menu .title{font-size:min(12vh,50px)!important}'+
'#qL,#qR{position:absolute;top:calc(max(env(safe-area-inset-top),0px) + min(12vh,46px));display:flex;flex-direction:column;gap:min(1.3vh,5px);z-index:8;width:min(25vw,128px)}'+
'#qL{left:max(env(safe-area-inset-left),8px)}#qR{right:max(env(safe-area-inset-right),8px)}'+
'#qL .btn,#qR .btn{position:relative!important;inset:auto!important;transform:none!important;margin:0!important;width:100%;height:min(8.4vh,33px);padding:0 6px!important;display:flex!important;align-items:center;justify-content:flex-start;gap:6px;font-size:min(3.4vh,12px)!important;border-radius:11px!important;border-bottom-width:3px!important;overflow:visible}'+
'.qi{font-size:min(4.4vh,16px);flex:none;line-height:1}'+
'.ql{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;text-align:left}'+
'.qbd{position:absolute;top:-5px;right:-3px;min-width:16px;height:16px;border-radius:8px;background:#ff3b3b;border:2px solid #14102b;font:900 10px Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:0 3px;color:#fff;text-shadow:none}'+
'#qpick{right:calc(min(25vw,128px) + 16px)!important;bottom:8px!important}';
document.head.appendChild(st);

function render(b,raw){
 raw=String(raw==null?'':raw);b.__raw=raw;
 const m=RE.exec(raw.trim()),ic=m?m[1]:'',rest=m?m[2]:raw.trim();
 let lab='',bd='';
 for(const s of SH)if(s[0].test(raw)){lab=s[1];break;}
 if(!lab)lab=rest.slice(0,12);
 if(/KARNET/.test(raw)){const l=/Lv(\d+)/.exec(raw),f=/\((\d+) do/.exec(raw);if(l)lab='Karnet '+l[1];if(f)bd=f[1];}
 else if(/SKRZYNKI/.test(raw)){const c=/\((\d+)\)/.exec(raw);if(c&&+c[1]>0)bd=c[1];}
 else if(/ŚWIĘTA|WYDARZENIE/.test(raw)){const d=/za (\d+) dni/.exec(raw),f=/(\d+)\s*$/.exec(raw);if(d)lab='Święta '+d[1]+'d';else if(f)lab='Święta ❄'+f[1];}
 NT.set.call(b,'');
 const a=document.createElement('span');a.className='qi';a.textContent=ic;
 const c=document.createElement('span');c.className='ql';c.textContent=lab;
 b.appendChild(a);b.appendChild(c);
 if(bd){const d=document.createElement('span');d.className='qbd';d.textContent=bd;b.appendChild(d);}
}
function adopt(b){
 if(b.__q)return;b.__q=1;
 const raw=NT.get.call(b);
 Object.defineProperty(b,'textContent',{configurable:true,get(){return this.__raw;},set(v){render(this,v);}});
 render(b,raw);
}

const L=document.createElement('div');L.id='qL';
const R=document.createElement('div');R.id='qR';
menu.appendChild(L);menu.appendChild(R);

function layout(){
 const bs=[...menu.querySelectorAll('button')].filter(b=>b.id!=='play'&&b.style.display!=='none'&&!b.closest('#qpick'));
 bs.forEach(adopt);
 const used=new Set();
 const put=(rail,list)=>{
  let i=0;
  list.forEach(re=>{
   const b=bs.find(x=>!used.has(x)&&re.test(x.__raw||''));
   if(!b)return;
   used.add(b);
   if(rail.children[i]!==b)rail.insertBefore(b,rail.children[i]||null);
   i++;
  });
  return i;
 };
 put(L,LO);
 let n=put(R,RO);
 bs.forEach(b=>{if(!used.has(b)){used.add(b);if(b.parentElement!==R)R.appendChild(b);}});
}
layout();
setInterval(layout,2000);
})();
