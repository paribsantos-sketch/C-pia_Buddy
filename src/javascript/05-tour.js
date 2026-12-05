
const buddyTourSteps=[
 {target:'.welcome',title:'Oi! Eu sou o Buddy! 🐾',text:'Que bom ter você aqui! Vou te mostrar rapidinho como o PomBuddy pode ajudar a organizar sua rotina, estudar, trabalhar e também se divertir.'},
 {target:'[data-screen="pomodoro"]',title:'🍅 Seu tempo de foco',text:'Aqui fica o Pomodoro. Escolha um período de concentração e faça pequenas pausas entre as sessões. Um passo de cada vez!'},
 {target:'[data-screen="studies"]',title:'📚 Cantinho dos estudos',text:'Aqui você organiza seus estudos, acompanha tarefas e reúne seus materiais. Transforme aquele conteúdo complicado em pequenas etapas.'},
 {target:'[data-screen="work"]',title:'💼 Área de trabalho',text:'Nesta área você organiza tarefas profissionais, acompanha prioridades e não deixa compromissos importantes passarem.'},
 {target:'[data-screen="games"]',title:'🎮 Diversão com equilíbrio',text:'Aqui é a área dos jogos! Você pode jogar com consciência usando um cronômetro de sessão, pausas programadas no intervalo que preferir e lembretes para beber água e levantar. Quando chegar ao limite de tempo que você definiu, o PomBuddy vai te avisar que está na hora de encerrar e descansar.'},
 {target:'.goal-preview',title:'🎯 Suas metas',text:'Defina objetivos pessoais, marque o que já concluiu e acompanhe seu progresso. Cada pequena conquista conta!'},
 {target:'[data-screen="music"]',title:'🎵 Sua trilha sonora',text:'Escolha uma playlist para acompanhar seus momentos de foco, energia ou descanso.'},
 {target:'[data-screen="analytics"]',title:'📊 Veja sua evolução',text:'Aqui você acompanha seus resultados: tempo de foco, tarefas concluídas e hábitos. Use esses dados para perceber o quanto já avançou.'},
 {target:'[data-screen="friends"]',title:'👥 Juntos é mais divertido',text:'Convide amigos, compartilhe sessões e criem desafios para manter a motivação.'},
 {target:'.home-bottom .card:last-child',title:'✨ E eu vou estar por aqui!',text:'Na Buddy IA você pode pedir sugestões, ajuda para organizar a semana e dicas para manter o foco. Sou seu companheiro nessa jornada!'},
 {target:'.home-summary',title:'Pronto para começar? 🌟',text:'Esse é seu painel inicial, com um resumo da sua semana e atalhos para as áreas principais. Você pode rever esta apresentação quando quiser. Vamos nessa?'}
];
let buddyTourIndex=0;
function startBuddyTour(){show('home');document.getElementById('buddyTour').classList.add('show');buddyTourIndex=0;renderBuddyTour();document.getElementById('buddyStart').style.display='none'}
function renderBuddyTour(){
 const step=buddyTourSteps[buddyTourIndex],guide=document.getElementById('buddyGuide');
 if(guide&&typeof mascotAsset==='function'){let profile=null;try{profile=JSON.parse(pbSafeStorage.getItem('pombuddy_profile')||'null')}catch(e){}guide.src=mascotAsset((profile||{}).pet||'Capivara','leitura')}
 document.getElementById('buddyTourTitle').textContent=step.title;
 document.getElementById('buddyTourText').textContent=step.text;
 document.getElementById('buddyTourProgress').textContent=(buddyTourIndex+1)+' / '+buddyTourSteps.length;
 document.getElementById('buddyPrev').style.visibility=buddyTourIndex===0?'hidden':'visible';
 document.getElementById('buddyNext').textContent=buddyTourIndex===buddyTourSteps.length-1?'Concluir ✓':'Próximo →';
 const mobile=window.matchMedia('(max-width:700px)').matches;
 const alt={'.welcome':'.welcome','[data-screen="pomodoro"]':'#pbMobileNav [data-screen="pomodoro"]','[data-screen="studies"]':'#pbMobileNav [data-screen="studies"]','[data-screen="work"]':'#pbMobileNav [data-screen="work"]','[data-screen="games"]':'#pbMobileNav [data-screen="games"]','[data-screen="music"]':'#pbMobileNav [data-screen="music"]','[data-screen="friends"]':'#pbMobileNav [data-screen="friends"]'};
 const selectors=mobile?[alt[step.target],step.target]:[step.target];let target=null;
 for(const sel of selectors){if(!sel)continue;const matches=[...document.querySelectorAll(sel)];target=matches.find(el=>{const st=getComputedStyle(el),r=el.getBoundingClientRect();return st.display!=='none'&&st.visibility!=='hidden'&&r.width>0&&r.height>0});if(target)break}
 const spot=document.getElementById('buddySpot'),panel=document.getElementById('buddyPanel');
 if(!target){spot.style.display='none';return}
 spot.style.display='block';
 const place=()=>{if(!document.getElementById('buddyTour').classList.contains('show'))return;const r=target.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,pad=mobile?5:8;
 const left=Math.max(5,r.left-pad),top=Math.max(5,r.top-pad),width=Math.min(vw-left-5,r.width+pad*2),height=Math.min(vh-top-5,r.height+pad*2);
 spot.style.left=left+'px';spot.style.top=top+'px';spot.style.width=Math.max(10,width)+'px';spot.style.height=Math.max(10,height)+'px';
 if(mobile){const nearBottom=r.top>vh*.55;panel.style.setProperty('top',nearBottom?'calc(8px + env(safe-area-inset-top))':'auto','important');panel.style.setProperty('bottom',nearBottom?'auto':'calc(8px + env(safe-area-inset-bottom))','important')}
 };
 if(!mobile){target.scrollIntoView({behavior:'smooth',block:'center',inline:'nearest'})}
 else if(target.getBoundingClientRect().top<10||target.getBoundingClientRect().bottom>innerHeight-10){target.scrollIntoView({behavior:'instant',block:'center'})}
 requestAnimationFrame(()=>{place();setTimeout(place,160);setTimeout(place,360)});
}
function moveBuddyTour(dir){buddyTourIndex+=dir;if(buddyTourIndex<0)buddyTourIndex=0;if(buddyTourIndex>=buddyTourSteps.length){skipBuddyTour();return}renderBuddyTour()}
function skipBuddyTour(){document.getElementById('buddyTour').classList.remove('show');document.getElementById('buddyStart').style.display='block';document.getElementById('buddyStart').textContent='✨ Rever apresentação'}
window.addEventListener('resize',()=>{if(document.getElementById('buddyTour').classList.contains('show'))renderBuddyTour()});
// Automatic onboarding is controlled exclusively by the account flow below.
