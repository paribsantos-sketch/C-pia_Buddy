
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.screen===id));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-screen]').forEach(x=>x.onclick=()=>show(x.dataset.screen));
function notify(s){let t=document.getElementById('toast');t.textContent=s;t.style.display='block';clearTimeout(window.tt);window.tt=setTimeout(()=>t.style.display='none',2100)}
let secs=1500,interval=null,playing=false,done=0;
function clock(){document.getElementById('clock').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');syncFloat()}
let pomKind='estudar', floatingTimer=false;
const pomModes={estudar:{art:'PB_ASSET_99d0c4c887c8ec7f6a5c2ca4',name:'Estudar',icon:'📚',desc:'Um bloco de concentração para avançar nos estudos.',title:'Seu cantinho de estudos',text:'Organize seu material, escolha uma meta e comece no seu ritmo.',tip:'Comece por uma tarefa pequena. O importante é dar o primeiro passo.',focus:1500,rest:300},trabalhar:{art:'PB_ASSET_7662e27fb0842302b59ebb3d',name:'Trabalhar',icon:'💼',desc:'Organize suas entregas e avance uma tarefa por vez.',title:'Foco no trabalho',text:'Priorize o que importa e reserve um tempo para cada entrega.',tip:'Comece pela tarefa mais importante ou com prazo mais próximo.',focus:3000,rest:600},jogos:{art:'PB_ASSET_fb44541754a612a9d9289823',name:'Jogos',icon:'🎮',desc:'Aproveite seu tempo de jogo com pausas e lembretes.',title:'Jogue com equilíbrio',text:'Curta sua partida e lembre-se de beber água e descansar.',tip:'Faça pequenas pausas entre as partidas para se alongar.',focus:3600,rest:600},leitura:{art:'PB_ASSET_f53bc03a0ddb7d78e9ef68c9',name:'Leitura',icon:'📖',desc:'Um tempo tranquilo para mergulhar na leitura.',title:'Um capítulo de cada vez',text:'Escolha seu livro, encontre uma posição confortável e aproveite.',tip:'Defina uma meta de páginas ou minutos antes de começar.',focus:1200,rest:300}};
function selectPomMode(kind,b){pomKind=kind;document.querySelectorAll('.mode-tab').forEach(x=>x.classList.toggle('active',x===b));let m=pomModes[kind];document.getElementById('pomModeIcon').textContent=m.icon;const selected=pbStore.get('profile',null);document.getElementById('pomModeArt').src=mascotAsset((selected&&selected.pet)||'Capivara',kind);document.getElementById('pomModeName').textContent='Modo '+m.name;document.getElementById('pomModeDesc').textContent=m.desc;document.getElementById('pomEncouragement').textContent=m.title;document.getElementById('pomEncouragementText').textContent=m.text;document.getElementById('pomTip').textContent=m.tip;document.getElementById('floatModeLabel').textContent=m.name;let buttons=document.querySelectorAll('#pomIntervals .mode');buttons[0].dataset.sec=m.focus;buttons[0].textContent=Math.round(m.focus/60)+' min';buttons[1].dataset.sec=m.focus*2;buttons[1].textContent=Math.round(m.focus*2/60)+' min';buttons[2].dataset.sec=m.rest;buttons[2].textContent='Pausa '+Math.round(m.rest/60);buttons[3].dataset.sec=m.rest*3;buttons[3].textContent='Pausa '+Math.round(m.rest*3/60);setPomInterval(buttons[0]);syncFloat();}
function setPomInterval(b){document.querySelectorAll('#pomIntervals .mode').forEach(x=>x.classList.toggle('selected',x===b));secs=Number(b.dataset.sec);stop();clock();syncFloat()}
function mode(b){setPomInterval(b)}
function toggleFloatingTimer(){floatingTimer=!floatingTimer;document.getElementById('floatingTimer').classList.toggle('visible',floatingTimer);document.getElementById('floatToggle').textContent=floatingTimer?'✓ Pomodoro flutuando':'↗ Deixar flutuando';syncFloat()}
function syncFloat(){let c=document.getElementById('floatClock');if(c)c.textContent=document.getElementById('clock').textContent;let p=document.getElementById('floatPlay');if(p)p.textContent=playing?'⏸':'▶'}
function toggleEmailDone(input){input.closest('.email-row').classList.toggle('done',input.checked);let n=document.querySelectorAll('.email-row input:checked').length;document.querySelector('.inbox-count').textContent=(5-n)+' pendentes · '+n+' respondidos'}
const lessonData=[['Matemática: funções do 1º grau','Uma introdução visual com exemplos resolvidos e exercícios para praticar.','Matemática funções do primeiro grau aula'],['Geografia: clima e vegetação','Conheça os principais tipos de clima e como eles influenciam as paisagens.','Geografia clima e vegetação aula'],['História: Brasil Colônia','Uma jornada pelos principais acontecimentos do período colonial.','História Brasil Colônia aula'],['Português: interpretação de texto','Estratégias para compreender textos e identificar informações importantes.','Português interpretação de texto aula']];let lessonIndex=0;
function chooseLesson(i){lessonIndex=i;document.querySelectorAll('.lesson-tile').forEach((x,n)=>x.classList.toggle('active',n===i));document.getElementById('lessonFeatureTitle').textContent=lessonData[i][0];document.getElementById('lessonFeatureText').textContent=lessonData[i][1];const ms=document.getElementById('materialSubject');if(ms)ms.textContent=lessonData[i][0].split(':')[0];const box=document.getElementById('subjectMaterials');if(box){const subject=lessonData[i][0].split(':')[0];box.innerHTML='<div class="task">📄 Resumo de '+subject+'</div><div class="task">✍️ Exercícios de '+subject+'</div><div class="task">📌 Roteiro de revisão de '+subject+'</div><a target="_blank" rel="noopener" href="https://www.google.com/search?q='+encodeURIComponent(subject+' resumo exercícios')+'">🔎 Encontrar materiais complementares</a>'}document.querySelectorAll('.lesson-tile')[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})}
function openLessonVideo(){const q=lessonData[lessonIndex][2];window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank','noopener')}
function moveLesson(dir){chooseLesson((lessonIndex+dir+lessonData.length)%lessonData.length)}

function toggleTimer(){if(playing){stop();return}playing=true;document.getElementById('timerBtn').textContent='⏸ Pausar';syncFloat();interval=setInterval(()=>{secs--;clock();registerFocusSecond('pomodoro',pomKind);if(secs<=0){stop();done++;document.getElementById('sessions').textContent=done;notify('Sessão concluída! 🎉')}},1000)}
function stop(){playing=false;clearInterval(interval);document.getElementById('timerBtn').textContent='▶ Começar';syncFloat()}
function resetTimer(){stop();secs=Number(document.querySelector('.mode.selected').dataset.sec);clock()}
function addTask(e,container,input){e.preventDefault();let val=document.getElementById(input).value.trim();if(!val)return;let l=document.createElement('label');l.className='task';l.innerHTML='<input type="checkbox">';l.append(document.createTextNode(val));document.getElementById(container).append(l);e.target.reset()}
function addGoal(e){e.preventDefault();let val=goalInput.value.trim();if(!val)return;let l=document.createElement('label');l.className='task';l.innerHTML='<input type="checkbox">';l.append(document.createTextNode(val));goalList.append(l);e.target.reset();updateGoal()}
function updateGoal(){let boxes=[...goalList.querySelectorAll('input')],n=boxes.filter(x=>x.checked).length;goalCount.textContent=n+' de '+boxes.length+' concluídas';goalBar.style.width=(boxes.length?n/boxes.length*100:0)+'%'}
goalList.addEventListener('change',updateGoal)

let gameElapsed=0,gameTick=null,gameLastBreak=0,gameRunning=false;
function fmtGame(t){let h=Math.floor(t/3600),m=Math.floor((t%3600)/60),sec=t%60;return [h,m,sec].map(x=>String(x).padStart(2,'0')).join(':')}
function renderGameClock(){document.getElementById('gameClock').textContent=fmtGame(gameElapsed)}
function toggleGameTimer(){
 if(gameRunning){clearInterval(gameTick);gameRunning=false;document.getElementById('gameStart').textContent='▶ Continuar sessão';return}
 if(Number(document.getElementById('gameMax').value)>0 && gameElapsed>=Number(document.getElementById('gameMax').value)*60)document.getElementById('gameMax').value='0';gameRunning=true;document.getElementById('gameStart').textContent='⏸ Pausar sessão';
 gameTick=setInterval(()=>{
  gameElapsed++;renderGameClock();registerFocusSecond('games','jogos');
  const maxSec=Number(document.getElementById('gameMax').value)*60;
  if(maxSec>0 && gameElapsed>=maxSec){clearInterval(gameTick);gameRunning=false;document.getElementById('gameStart').textContent='▶ Continuar sessão';document.getElementById('gameMessage').textContent='⛔ Tempo planejado atingido. Você pode encerrar ou continuar.';notify('Tempo de jogo planejado atingido!');return}
  if(typeof window.pbGameBreakTick==='function')window.pbGameBreakTick(gameElapsed);
 },1000)
}
function resetGameTimer(){clearInterval(gameTick);gameRunning=false;gameElapsed=0;gameLastBreak=0;renderGameClock();document.getElementById('gameStart').textContent='▶ Iniciar sessão';document.getElementById('gameMessage').textContent='Lembretes de água, banheiro e descanso aparecem durante a sessão.'}
renderGameClock();

function toggleMusic(){notify('Controles de áudio (demonstração)')}
function playlist(n){playlistTitle.textContent='Playlist: '+n;notify('Playlist '+n+' selecionada')}
function addAgenda(e){e.preventDefault();let v=agendaInput.value.trim();if(!v)return;let d=document.createElement('div');d.className='task';d.textContent='🗓️ '+v;agendaList.append(d);e.target.reset()}
function response(s){if(s.toLowerCase().includes('semana'))return'Vamos separar sua semana em blocos de foco, descanso e prioridades. 🗓️';if(s.toLowerCase().includes('foco'))return'Dica: deixe o celular de lado, escolha uma tarefa e faça 25 minutos sem interrupções. 🍅';return'Que tal começar por uma tarefa pequena e reservar 25 minutos para ela? Você consegue! 🐾'}
function chatAdd(s,user){let d=document.createElement('div');d.className='bubble'+(user?' user':'');d.textContent=s;chat.append(d);chat.scrollTop=chat.scrollHeight}
function sendChat(e){e.preventDefault();let s=chatInput.value.trim();if(!s)return;chatAdd(s,true);chatInput.value='';setTimeout(()=>chatAdd(response(s),false),250)}
function quick(s){chatAdd(s,true);setTimeout(()=>chatAdd(response(s),false),250)}
clock();
