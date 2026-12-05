
(function(){
  'use strict';
  const VALID=['Capivara','Coala','Dinossauro'];
  const MODE={reading:'leitura',study:'estudar',work:'trabalhar',games:'jogos'};
  function currentPet(){
    for(const key of ['pombuddy_profile']){
      try {const p=JSON.parse((window.pbSafeStorage||localStorage).getItem(key)||'null');if(p&&VALID.includes(p.pet))return p.pet;}catch(e){}
    }
    return 'Capivara';
  }
  function srcFor(pet,mode){
    if(typeof mascotAsset==='function')return mascotAsset(pet,mode);
    return null;
  }
  function syncMascots(){
    const pet=currentPet();
    document.querySelectorAll('img[data-buddy-mode]').forEach(img=>{
      const next=srcFor(pet,img.dataset.buddyMode);
      if(next&&img.getAttribute('src')!==next)img.setAttribute('src',next);
      img.alt=pet+' — '+img.dataset.buddyMode;
    });
    const pom=document.getElementById('pomModeArt');
    if(pom){const kind=typeof pomKind==='string'?pomKind:'estudar';const next=srcFor(pet,kind);if(next&&pom.getAttribute('src')!==next)pom.setAttribute('src',next);}
    document.querySelectorAll('.pb-character-art').forEach(img=>{
      const next=srcFor(pet,'trabalhar');if(next&&img.getAttribute('src')!==next)img.setAttribute('src',next);
    });
    document.querySelectorAll('.pb-pet').forEach(btn=>{
      const img=btn.querySelector('img[data-pet-thumbnail]');
      if(img){const next=srcFor(btn.dataset.pet,'leitura');if(next&&img.getAttribute('src')!==next)img.setAttribute('src',next);}
    });
  }
  // Original code changes the active mode and profile; keep all visuals in sync.
  document.addEventListener('click',e=>{
    if(e.target.closest('.pb-pet'))return;
    if(e.target.closest('#pbContinue,.mode-tab,[data-screen],.pb-mnav,.pb-more-grid button')){
      setTimeout(syncMascots,0);setTimeout(syncMascots,250);
    }
  });
  const obs=new MutationObserver(mutations=>{
    if(mutations.some(m=>m.type==='childList'&&Array.from(m.addedNodes).some(n=>n.nodeType===1&&(n.matches?.('.pb-character-art')||n.querySelector?.('.pb-character-art')))))syncMascots();
  });
  const chat=document.getElementById('pbChatBody');if(chat)obs.observe(chat,{childList:true,subtree:true});
  window.addEventListener('pageshow',syncMascots);
  window.addEventListener('storage',syncMascots);
  document.addEventListener('DOMContentLoaded',syncMascots);
  setTimeout(syncMascots,0);
})();
