/* ---------- MUZYKA KUKIRIN: START OD 11 SEKUNDY, PAUZA I WZNOWIENIE ---------- */
(function(){
 if(window.__p53)return;
 window.__p53=true;

 const music=new Audio('assets/music/okekel-miniman.mp3');
 music.preload='auto';
 music.loop=true;

 let riding=false;
 let roundNeedsStart=true;
 let roundToken=0;

 function onKukirin(){
  return !!(G&&G.ku&&P&&P.rd&&!P.dead&&!G.over&&state==='play');
 }

 function playForCurrentRound(){
  const token=roundToken;
  if(roundNeedsStart){
   if(music.readyState<1){
    music.addEventListener('loadedmetadata',function(){
     if(token!==roundToken||!onKukirin())return;
     music.currentTime=11;
     roundNeedsStart=false;
     riding=true;
     music.play().catch(()=>{});
    },{once:true});
    return;
   }
   music.currentTime=11;
   roundNeedsStart=false;
  }
  riding=true;
  music.play().catch(()=>{});
 }

 function syncMusic(){
  const active=onKukirin();
  if(active&&!riding){
   playForCurrentRound();
  }else if(!active&&riding){
   riding=false;
   music.pause(); // currentTime zostaje zachowany na czas kolejnego wejścia
  }
 }

 // Każde uruchomienie nowego meczu w trybie Kukirin ustawia początek na 00:11.
 const previousStartGame=startGame;
 startGame=function(){
  const result=previousStartGame.apply(this,arguments);
  if(G&&G.ku){
   roundToken++;
   riding=false;
   roundNeedsStart=true;
   music.pause();
  }
  return result;
 };

 const previousUpdate=update;
 update=function(dt){
  previousUpdate.apply(this,arguments);
  syncMusic();
 };


 // Pauza gry zatrzymuje audio, ale nie zeruje currentTime ani stanu jazdy.
 const previousPauseGame=pauseGame;
 pauseGame=function(){
  previousPauseGame.apply(this,arguments);
  if(G&&G.ku&&riding)music.pause();
 };
 $('#resume').addEventListener('click',()=>{
  if(G&&G.ku&&riding&&P&&P.rd&&!P.dead&&!G.over)music.play().catch(()=>{});
 });
 const stopForMenu=()=>{
  if(!G||!G.ku)return;
  riding=false;
  music.pause();
  roundNeedsStart=true;
 };
 $('#quit').addEventListener('click',stopForMenu);
 $('#tomenu').addEventListener('click',stopForMenu);

 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   music.pause();
  }else if(riding&&onKukirin()){
   music.play().catch(()=>{});
  }
 });
 window.addEventListener('pagehide',()=>music.pause());
})();
