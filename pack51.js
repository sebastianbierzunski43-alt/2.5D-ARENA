(function(){
if(window.__p51)return;window.__p51=1;
const b=document.createElement('button');
b.className='btn blue small tl';b.textContent='🕰️ WERSJA OG';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(b);
b.onclick=()=>{
 if(confirm('Wrócić do pierwszej wersji gry (OG)?\n5 bohaterów, 3 areny, tryb 3 vs 3 o diamenty. Bez ulepszeń, skrzynek i zapisu. Twój postęp w nowej grze zostaje nietknięty.'))location.href='og.html';
};
})();
