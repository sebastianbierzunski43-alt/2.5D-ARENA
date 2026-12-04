(function(){
if(window.__p46)return;window.__p46=1;
let spec=false,tgt=null;
const noResp=g=>g.sd||g.sdc||g.kn;
const active=()=>!!(G&&P&&P.dead&&!G.over&&state==='play'&&noResp(G));
function cands(){
 const tm=G.ents.filter(e=>e!==P&&!e.dead&&e.team===P.team);
 return tm.length?tm:G.ents.filter(e=>e!==P&&!e.dead);
}
function pick(d){
 const c=cands();
 if(!c.length){tgt=null;return;}
 const i=c.indexOf(tgt);
 if(i<0){tgt=c[0];return;}
 tgt=c[(i+d+c.length)%c.length];
}

/* ---------- KAMERA NA KOLEDZE ---------- */
const _r=render;
render=function(){
 spec=active();
 if(!spec){tgt=null;return _r.apply(this,arguments);}
 if(!tgt||tgt.dead||G.ents.indexOf(tgt)<0)pick(0);
 if(!tgt){spec=false;return _r.apply(this,arguments);}
 const real=P;P=tgt;
 try{_r.apply(this,arguments);}finally{P=real;}
 overlay();
};
const _dc=drawControls;
drawControls=function(){if(spec)return;return _dc.apply(this,arguments);};

function overlay(){
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const t=tgt,nm=(t.nick||t.d.name)+' ('+t.d.name+')',c=cands();
 rr(ctx,W/2-150,56,300,30,12);ctx.fillStyle='rgba(0,0,0,.55)';ctx.fill();
 tx(ctx,'👁 '+nm,W/2,72,14,t.team===P.team?'#9ccaff':'#ff9a9a');
 tx(ctx,'Wyeliminowany • oglądasz grę'+(c.length>1?' • strzałki zmieniają gracza':''),W/2,H-22,12,'#fff');
 if(c.length>1)for(const s of[-1,1]){
  const x=s<0?40:W-40,y=H*.5;
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.arc(x,y,24,0,7);ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle='#ffd93b';ctx.stroke();
  tx(ctx,s<0?'◀':'▶',x,y+1,20,'#ffd93b');
 }
}

/* ---------- ZMIANA GRACZA ---------- */
window.addEventListener('pointerdown',e=>{
 if(!spec||e.target!==cv)return;
 const x=e.clientX,y=e.clientY;
 if(y>H*.2&&y<H*.8&&(x<84||x>W-84)){
  e.preventDefault();e.stopImmediatePropagation();
  pick(x<84?-1:1);
 }
},true);
window.addEventListener('keydown',e=>{
 if(!spec)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  pick(e.key==='ArrowLeft'?-1:1);e.preventDefault();e.stopImmediatePropagation();
 }
},true);
})();
