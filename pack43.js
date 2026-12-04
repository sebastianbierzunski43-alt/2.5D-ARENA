(function(){
if(window.__p43)return;window.__p43=1;
const MIN=.2;
let mouse=false;
window.addEventListener('pointerdown',e=>{mouse=e.pointerType==='mouse';},true);
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouse=true;},true);
const pd=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'globalAlpha');
let mul=1;
Object.defineProperty(ctx,'globalAlpha',{configurable:true,get(){return pd.get.call(this);},set(v){pd.set.call(this,v*mul);}});
const F={j:1,a:1,s:1,g:1,e:1};
let last=performance.now();
function geo(){
 const R=btn.ar*.95,L=[];
 L.push({k:'j',x:joy.on?joy.ox:btn.jx,y:joy.on?joy.oy:btn.jy,r:R,c:R+6});
 L.push({k:'a',x:btn.ax,y:btn.ay,r:btn.ar,c:btn.ar+14});
 L.push({k:'s',x:btn.sx,y:btn.sy,r:btn.sr,c:btn.sr+12});
 if(P&&P.hasG){const r=btn.sr*.8;L.push({k:'g',x:btn.sx-btn.sr*2.4,y:btn.sy+btn.sr*.1,r:r,c:r+6});}
 const r2=btn.ar*.4;L.push({k:'e',x:btn.ax-btn.ar*2.2,y:btn.ay+btn.ar*.15,r:r2,c:r2+6});
 return L;
}
const _dc=drawControls;
drawControls=function(){
 if(!G||!P||G.over||mouse){for(const k in F)F[k]=1;return _dc.apply(this,arguments);}
 const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
 const B=geo(),near=[];
 for(const e of G.ents)if(e!==P&&!e.dead&&vis(e,P.team))near.push([(e.x-G.cx)*S,(e.y-G.cy)*S,e.r*S*1.1]);
 if(G.b2&&G.bb)near.push([(G.b2.x-G.cx)*S,(G.b2.y-G.cy)*S,G.b2.r*S]);
 const k=Math.min(1,dt*10);
 for(const b of B){
  let hit=false;
  for(const n of near)if(Math.hypot(n[0]-b.x,n[1]-b.y)<b.r+n[2]){hit=true;break;}
  F[b.k]+=((hit?MIN:1)-F[b.k])*k;
 }
 const act=B.filter(b=>F[b.k]<.97);
 if(!act.length)return _dc.apply(this,arguments);
 const hole=b=>{ctx.moveTo(b.x+b.c,b.y);ctx.arc(b.x,b.y,b.c,0,6.2832);};
 ctx.save();
 ctx.beginPath();ctx.rect(-50,-50,W+100,H+100);act.forEach(hole);ctx.clip('evenodd');
 _dc.apply(this,arguments);
 ctx.restore();
 for(const b of act){
  ctx.save();
  ctx.beginPath();hole(b);ctx.clip();
  mul=F[b.k];ctx.globalAlpha=1;
  try{_dc.apply(this,arguments);}finally{mul=1;}
  ctx.restore();
 }
};
})();
