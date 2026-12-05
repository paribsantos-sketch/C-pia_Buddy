
(function(){
 const selected=()=>{try{const p=typeof buddyProfile==='function'?buddyProfile():null;if(p&&p.pet)return p.pet;}catch(e){};try{const raw=(window.pbSafeStorage||localStorage).getItem('pombuddy_profile');if(raw){const p=JSON.parse(raw);if(p.pet)return p.pet;}}catch(e){};return window.__pbPet||'Capivara';};
 const asset=(pet,mode)=>window.mascotAsset?window.mascotAsset(pet,mode):null;
 const update=()=>{
  const pet=selected();
  document.querySelectorAll('[data-pet-thumbnail]').forEach(el=>{const name=el.getAttribute('data-pet-thumbnail');const src=asset(name,'leitura');if(src&&el.src!==src)el.src=src;});
  document.querySelectorAll('img[data-buddy-mode]').forEach(el=>{const mode=el.dataset.buddyMode||'leitura';const src=asset(pet,mode);if(src&&el.src!==src)el.src=src;});
  const pom=document.getElementById('pomModeArt');if(pom){const mode=(document.querySelector('[data-mode].active')?.dataset.mode||'estudar').toLowerCase();const src=asset(pet,mode==='estudo'?'estudar':mode);if(src&&pom.src!==src)pom.src=src;}
  document.querySelectorAll('.pb-character-art').forEach(el=>{const src=asset(pet,'trabalhar');if(src&&el.src!==src)el.src=src;});
  document.querySelectorAll('img.mascot:not([data-buddy-mode]):not(#pomModeArt)').forEach(el=>{const src=asset(pet,'leitura');if(src&&el.src!==src)el.src=src;});
  const guide=document.getElementById('buddyGuide');if(guide){const src=asset(pet,'leitura');if(src&&guide.src!==src)guide.src=src;}
 };
 let pending=false;const schedule=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;update()})};
 document.addEventListener('click',schedule,true);
 document.addEventListener('change',schedule,true);
 document.addEventListener('DOMContentLoaded',()=>{update();const obs=new MutationObserver(schedule);obs.observe(document.body,{childList:true,subtree:true});const tour=document.getElementById('buddyTour');if(tour){new MutationObserver(schedule).observe(tour,{attributes:true,attributeFilter:['class']});}const guide=document.getElementById('buddyGuide');if(guide){new MutationObserver(schedule).observe(guide,{attributes:true,attributeFilter:['src']});}});
 window.pbRefreshMascots=update;
})();
