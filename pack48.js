(function(){
if(window.__p48)return;window.__p48=1;
const NEW=[
{id:'darryl',name:'DARRYL',role:'CZOŁG',hp:6800,spd:225,rng:300,reload:1.2,r:21,col:'#8a5a3a',skin:'#d9a07a',hair:'#14102b',gun:'#555',bsp:800,
 atk:'Dwa strzały z dubeltówki po 4 śruciny.',sup:'Rolka beczki: taranuje i odrzuca wrogów.',ac:{t:'cone',h:.3,len:300},sc:{t:'line',w:46,len:330}},
{id:'carl',name:'CARL',role:'KILOF',hp:5600,spd:235,rng:420,reload:1.1,r:18,col:'#e8a020',skin:'#e0a070',hair:'#6a3a1a',gun:'#8a5a2a',bsp:700,
 atk:'Kilof leci do przodu i wraca, rani w obie strony.',sup:'Wir: kręcisz się z kilofem i ranisz wszystkich wokół.',ac:{t:'line',w:24,len:420},sc:{t:'ring',r:95}},
{id:'frank',name:'FRANK',role:'MŁOT',hp:8200,spd:205,rng:280,reload:1.4,r:23,col:'#4a9a5a',skin:'#8fcf7a',hair:null,gun:'#777',bsp:600,
 atk:'Uderzenie młotem w szerokim łuku z opóźnieniem.',sup:'Ogłusza wrogów przed Tobą na 2 s.',ac:{t:'cone',h:.6,len:280},sc:{t:'cone',h:.8,len:300}},
{id:'stu',name:'STU',role:'KASKADER',hp:3600,spd:245,rng:460,reload:1,r:17,col:'#f2f2f2',skin:'#f2c9a0',hair:'#ff6a1a',gun:'#ffb12a',bsp:950,
 atk:'Dwa szybkie strzały jeden po drugim.',sup:'Dash do przodu i przyspieszenie na 2,5 s.',ac:{t:'line',w:12,len:460},sc:{t:'line',w:40,len:230}},
{id:'nita',name:'NITA',role:'FALA',hp:4000,spd:225,rng:430,reload:1.1,r:17,col:'#c9803a',skin:'#c98a5b',hair:'#3a2a1a',gun:'#8a5a2a',bsp:700,
 atk:'Fala uderzeniowa, która przebija wrogów.',sup:'Przywołuje niedźwiedzia, który goni i gryzie wrogów.',ac:{t:'line',w:30,len:430},sc:{t:'ring',r:50}}
].filter(b=>!BR.some(x=>x.id===b.id));
if(!NEW.length)return;
BR.push(...NEW);
const st=document.createElement('style');
st.textContent='#cards,#upcards{grid-template-columns:repeat(10,1fr)!important}';
document.head.appendChild(st);

const rnd=(a,b)=>a+Math.random()*(b-a);
const angd=(a,b)=>{let d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return Math.abs(d);};
const solidB=(x,y)=>{const t=tileAt(x,y);return t===1||t===4;};
const eAng=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);

/* ---------- CARL: kilof ---------- */
function throwPick(e,a,rg){
 (G.cp=G.cp||[]).push({o:e,x:e.x,y:e.y,a:a,max:clamp(rg||420,160,420),d:0,ph:0,h0:new Set(),h1:new Set(),rot:0});
}
function stepPick(p,dt){
 const e=p.o,sp=700*dt;
 if(p.ph===0){
  const nx=p.x+Math.cos(p.a)*sp,ny=p.y+Math.sin(p.a)*sp;
  if(solidB(nx,ny)||p.d+sp>=p.max)p.ph=1;
  else{p.x=nx;p.y=ny;p.d+=sp;}
 }
 if(p.ph===1){
  const dx=e.x-p.x,dy=e.y-p.y,l=Math.hypot(dx,dy);
  if(l<30||e.dead)return true;
  const m=Math.min(l,sp*1.1);p.x+=dx/l*m;p.y+=dy/l*m;
 }
 p.rot+=dt*18;
 const set=p.ph?p.h1:p.h0;
 for(const o of G.ents){
  if(o.dead||o.team===e.team||set.has(o)||o.inv>0)continue;
  if(Math.hypot(o.x-p.x,o.y-p.y)<o.r+16){set.add(o);hurt(o,780,e,Math.atan2(o.y-p.y,o.x-p.x),0);}
 }
 return false;
}

/* ---------- FRANK ---------- */
function slam(f){
 const e=f.o;if(e.dead)return;
 G.fx.push({k:'ring',x:e.x+Math.cos(f.a)*130,y:e.y+Math.sin(f.a)*130,r:150,t:.3,m:.3,col:'#ffd08a'});
 for(const o of G.ents){
  if(o.dead||o.team===e.team||o.inv>0)continue;
  if(dist(o,e)>270+o.r||angd(eAng(e,o),f.a)>.6||!los(e.x,e.y,o.x,o.y))continue;
  hurt(o,1500,e,f.a,240);
 }
}
function stun(e,a){
 G.fx.push({k:'ring',x:e.x,y:e.y,r:300,t:.45,m:.45,col:'#ffe45c'});
 for(const o of G.ents){
  if(o.dead||o.team===e.team)continue;
  if(dist(o,e)>300+o.r||angd(eAng(e,o),a)>.8||!los(e.x,e.y,o.x,o.y))continue;
  hurt(o,700,e,a,0);o.stun=2;
 }
}

/* ---------- ATAKI I SUPERY ---------- */
const NA={
 darryl:(e,a)=>{for(let v=0;v<2;v++)for(let i=0;i<4;i++)shot(e,a+(i-1.5)*.14+rnd(-.02,.02),{sp:800,rng:300,dmg:260,r:5,col:'#ffd08a',delay:v*.14});},
 carl:(e,a,rg)=>throwPick(e,a,rg),
 frank:(e,a)=>{(G.fk=G.fk||[]).push({o:e,a:a,t:.5});},
 stu:(e,a)=>{for(let i=0;i<2;i++)shot(e,a+(i?.05:-.05),{sp:950,rng:460,dmg:480,r:6,col:'#ffe06a',delay:i*.09});},
 nita:(e,a)=>shot(e,a,{sp:700,rng:430,dmg:650,r:16,pierce:1,shape:'wave',col:'#ffd08a'})
};
const NS={
 darryl:(e,a)=>{e.dash={t:.9,a:a,hit:new Set()};},
 carl:e=>{e.spin=2.4;e.sct=0;},
 frank:(e,a)=>stun(e,a),
 stu:(e,a)=>{e.dash={t:.32,a:a,hit:new Set()};e.boost=Math.max(e.boost||0,2.5);},
 nita:(e,a)=>{
  const x=e.x+Math.cos(a)*40,y=e.y+Math.sin(a)*40,bad=hitsSolid(x,y,18);
  (G.br=G.br||[]).push({o:e,team:e.team,x:bad?e.x:x,y:bad?e.y:y,r:18,ai:{sd:1},t:9,cd:.3});
 }
};
const SN={darryl:200,carl:420,frank:150,stu:900,nita:480};
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 const f=NA[e.d.id];
 if(!f||(G&&G.bb&&G.b2&&G.b2.h===e))return _ta.apply(this,arguments);
 if(e.dead||e.stun>0||e.ammo<1||e.atkCd>0)return false;
 e.ammo-=1;e.atkCd=.2;e.ang=ang;e.reveal=.9;
 f(e,ang,rg);
 if(P&&dist(e,P)<650)sfx(SN[e.d.id],.1,'square',.04,-200);
 return true;
};
const _ts=trySuper;
trySuper=function(e,ang,rg){
 const f=NS[e.d.id];
 if(!f)return _ts.apply(this,arguments);
 if(e.dead||e.stun>0||e.sup<100)return false;
 e.sup=0;e.ang=ang;e.reveal=1.2;
 f(e,ang,rg);
 sfx(240,.4,'sawtooth',.06,300);
 return true;
};
const _so=superOk;
superOk=function(e,dd){
 switch(e.d.id){case'darryl':return dd>80&&dd<280;case'carl':return dd<190;case'frank':return dd<290;case'stu':return dd>100&&dd<250;case'nita':return dd<450;}
 return _so(e,dd);
};

/* ---------- RUCH, OGŁUSZENIE, WIR ---------- */
const _st=step;
step=function(e,mx,my,dt){
 let m=1;
 if(e.spin>0)m*=1.25;
 if(e.stun>0)m=0;
 _st(e,mx*m,my*m,dt);
};
const _rs=respawn;
respawn=function(e){_rs(e);e.spin=0;e.stun=0;};

const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||G.over||G.count>0)return;
 if(typeof NET!=='undefined'&&NET.role==='client')return;
 for(const e of G.ents){
  if(e.stun>0)e.stun-=dt;
  if(e.spin>0&&!e.dead){
   e.spin-=dt;e.sct-=dt;
   if(e.sct<=0){
    e.sct=.25;G.fx.push({k:'ring',x:e.x,y:e.y,r:95,t:.25,m:.25,col:'#ffd23f'});
    for(const o of G.ents)if(!o.dead&&o.team!==e.team&&dist(o,e)<95+o.r)hurt(o,430,e,eAng(e,o),120);
   }
  }
 }
 if(G.cp)for(let i=G.cp.length-1;i>=0;i--)if(stepPick(G.cp[i],dt))G.cp.splice(i,1);
 if(G.fk)for(let i=G.fk.length-1;i>=0;i--){const f=G.fk[i];f.t-=dt;if(f.t<=0){slam(f);G.fk.splice(i,1);}}
 if(G.br)for(let i=G.br.length-1;i>=0;i--){
  const b=G.br[i];b.t-=dt;b.cd-=dt;
  if(b.t<=0||b.o.dead){G.br.splice(i,1);continue;}
  let tg=null,td=700;
  for(const o of G.ents)if(!o.dead&&o.team!==b.team){const d=Math.hypot(o.x-b.x,o.y-b.y);if(d<td){td=d;tg=o;}}
  if(tg){
   const l=td||1,s=steer(b,(tg.x-b.x)/l,(tg.y-b.y)/l);
   moveEnt(b,s[0]*250*dt,s[1]*250*dt);
   if(td<b.r+tg.r+10&&b.cd<=0){hurt(tg,700,b.o,Math.atan2(tg.y-b.y,tg.x-b.x),150);b.cd=.65;}
  }
 }
};

/* ---------- RYSOWANIE EFEKTÓW ---------- */
const _db=drawBushes;
drawBushes=function(a,b,c,d){
 _db.apply(this,arguments);
 if(!G)return;
 for(const f of G.fk||[]){
  const e=f.o;if(e.dead)continue;
  ctx.fillStyle='rgba(255,100,60,'+(.12+.2*(1-f.t/.5))+')';
  ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,270,f.a-.6,f.a+.6);ctx.closePath();ctx.fill();
 }
 for(const p of G.cp||[]){
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.lineCap='round';
  ctx.strokeStyle='#14102b';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-3,18);ctx.lineTo(0,-18);ctx.stroke();
  ctx.strokeStyle='#8a5a2a';ctx.lineWidth=5;ctx.stroke();
  ctx.strokeStyle='#14102b';ctx.lineWidth=11;ctx.beginPath();ctx.arc(0,-14,18,Math.PI*1.1,Math.PI*1.9);ctx.stroke();
  ctx.strokeStyle='#b8bec6';ctx.lineWidth=6;ctx.stroke();
  ctx.restore();
 }
 for(const e of G.ents)if(!e.dead&&e.spin>0){
  ctx.strokeStyle='rgba(255,210,63,.8)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,70+Math.sin(TIME*20)*6,TIME*14,TIME*14+4);ctx.stroke();
 }
 for(const e of G.ents)if(!e.dead&&e.stun>0)tx(ctx,'⭐',e.x,e.y-e.r*2.8,18);
 for(const br of G.br||[]){
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(br.x,br.y+br.r,br.r,br.r*.45,0,0,7);ctx.fill();
  ctx.strokeStyle='#14102b';ctx.lineWidth=3;ctx.fillStyle='#8a5a2a';
  for(const q of[-1,1]){ctx.beginPath();ctx.arc(br.x+q*br.r*.7,br.y-br.r*.8,br.r*.3,0,7);ctx.fill();ctx.stroke();}
  ctx.beginPath();ctx.arc(br.x,br.y,br.r,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';for(const q of[-1,1]){ctx.beginPath();ctx.arc(br.x+q*br.r*.35,br.y-br.r*.2,br.r*.17,0,7);ctx.fill();}
  ctx.fillStyle='#14102b';ctx.beginPath();ctx.arc(br.x,br.y+br.r*.25,br.r*.2,0,7);ctx.fill();
 }
};

/* ---------- WYGLĄD: dodatki ---------- */
const ACC={
 darryl:(c,r,s)=>{c.strokeStyle='#3a2410';c.lineWidth=3.5*s;c.beginPath();c.moveTo(-r*.9,r*.15);c.lineTo(r*.9,r*.15);c.moveTo(-r*.9,r*.68);c.lineTo(r*.9,r*.68);c.stroke();},
 carl:(c,r,s)=>{c.fillStyle='#ffd23f';c.beginPath();c.arc(0,-r*.55,r*.82,Math.PI,6.2832);c.closePath();c.fill();c.stroke();c.fillRect(-r*.95,-r*.58,r*1.9,r*.14);c.strokeRect(-r*.95,-r*.58,r*1.9,r*.14);},
 frank:(c,r,s)=>{c.fillStyle='#9aa0a8';for(const q of[-1,1]){c.beginPath();c.arc(q*r*.8,-r*.12,r*.17,0,7);c.fill();c.stroke();}},
 stu:(c,r,s)=>{c.fillStyle='#fff';c.beginPath();c.arc(0,-r*.5,r*.84,Math.PI,6.2832);c.closePath();c.fill();c.stroke();c.fillStyle='#14102b';c.fillRect(-r*.8,-r*.55,r*1.6,r*.2);c.fillStyle='#ff6a1a';c.fillRect(-r*.1,-r*1.32,r*.2,r*.5);},
 nita:(c,r,s)=>{c.fillStyle='#a86a2a';for(const q of[-1,1]){c.beginPath();c.arc(q*r*.62,-r*1.05,r*.28,0,7);c.fill();c.stroke();}}
};
const _dbr=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 _dbr.apply(this,arguments);
 const f=ACC[d.id];if(!f||(o&&o.flash))return;
 const s=(o&&o.s)||1,r=d.r*s;
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3*s;
 f(c,r,s);c.restore();
};
try{buildSelect();}catch(e){}
})();
