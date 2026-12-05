
(()=>{let locked=false,oldY=0;
function sync(){
  const mobile=matchMedia('(max-width:800px)').matches;
  const section=document.getElementById('pomodoro');
  const room=section?.querySelector('.pb-room[data-pb-cap-test="1"]');
  const visible=!!(mobile&&room&&getComputedStyle(section).display!=='none'&&section.getClientRects().length&&getComputedStyle(room).display!=='none');
  if(!visible){document.documentElement.classList.remove('pb-cap-focus-active');if(room)room.style.removeProperty('--pb-cap-scene-height');locked=false;return}
  const vp=window.visualViewport?.height||innerHeight;
  const top=room.getBoundingClientRect().top;
  let bottom=vp;
  for(const el of document.elementsFromPoint(innerWidth/2,Math.max(0,vp-30))){
    if(el===room||room.contains(el)||section.contains(el))continue;
    const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
    if((cs.position==='fixed'||cs.position==='sticky')&&r.height>=48&&r.height<=170&&r.bottom>=vp-25&&r.top>vp*.55){bottom=Math.min(bottom,r.top)}
  }
  if(bottom===vp)bottom=vp-75;
  const height=Math.max(300,Math.round(bottom-top));
  room.style.setProperty('--pb-cap-scene-height',height+'px');
  section.style.setProperty('height',height+'px','important');
  section.style.setProperty('max-height',height+'px','important');
  section.style.setProperty('overflow','hidden','important');
  document.documentElement.classList.add('pb-cap-focus-active');
  if(!locked){scrollTo(0,0);locked=true}
}
addEventListener('resize',sync);window.visualViewport?.addEventListener('resize',sync);
document.addEventListener('click',()=>requestAnimationFrame(sync),true);
setInterval(sync,350);sync();
})();
