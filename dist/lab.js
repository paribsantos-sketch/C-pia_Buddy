(()=>{
'use strict';
const $=id=>document.getElementById(id), get=(s,p=document)=>p.querySelector(s);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const btn=(t,fn,cls='lab-btn')=>{const n=el('button',cls,t);n.type='button';n.addEventListener('click',fn);return n;};
const mode={
 general:['Buddy IA','Posso ajudar com foco, rotina ou estudos.','Planejar um bloco','Criar uma meta','Começar a estudar'],
 estudo:['Estudo','Quer montar uma sessão curta com o tempo que você tem?','Estudar por 30 min','Revisar em 15 min','Como começar?'],
 leitura:['Leitura','Quer definir uma meta de leitura que caiba no seu dia?','Ler por 20 min','Meta de 30 min','Como manter o ritmo?'],
 trabalho:['Trabalho','Vamos transformar sua prioridade em uma tarefa ou num bloco de foco.','Criar tarefa','Foco por 30 min','Dividir meu trabalho'],
 jogos:['Jogos','Posso explicar as pausas. Não interrompo sua partida.','Configurar pausas','Por que fazer pausa?','Como descansar?'],
 agenda:['Agenda','Posso preparar um bloco pra você revisar antes de salvar.','Planejar um bloco','Reservar 30 min','Organizar minha semana'],
 metas:['Metas','Qual hábito você quer começar hoje?','Criar uma meta','Meta de estudo','Meta de leitura'],
 historico:['Histórico','Posso resumir as sessões salvas aqui e sugerir um próximo passo.','Ver meu foco','O que posso melhorar?','Planejar próxima sessão']
};
const destinations={studies:'estudo',work:'trabalho',games:'jogos',agenda:'agenda',goals:'metas',analytics:'historico',pbRoutineScreen:'agenda'};
const kind={estudo:'estudar',leitura:'leitura',trabalho:'trabalhar'};
let lastTrigger=null, panelUI=null;
function currentMode(){return ({estudar:'estudo',leitura:'leitura',trabalhar:'trabalho',jogos:'jogos'})[typeof pomKind==='undefined'?'estudar':pomKind]||'estudo';}
function closePanel(restore=true){if(panelUI){panelUI.root.hidden=true;if(restore&&lastTrigger?.isConnected)lastTrigger.focus();}}
function toast(t){window.notify?.(t);}
function go(id){closePanel(false);window.show(id);}
function focusAction(k,m){
 if(typeof playing!=='undefined'&&playing)return 'Já existe uma sessão de foco em andamento. Pause ou termine essa sessão primeiro.';
 if(typeof gameRunning!=='undefined'&&gameRunning)return 'Seu cronômetro de jogo está em andamento. Pause ou encerre antes.';
 const tab=get('#pomodoro .mode-tab[onclick*="\''+kind[k]+'\'"]');
 if(!tab)return 'O modo solicitado não está disponível.';
 go('pomodoro');
 if(currentMode()!==k)tab.click();
 const intervals=$('pomIntervals');if(!intervals)return 'Não encontrei os controles do timer.';
 let custom=get('.lab-interval',intervals);
 if(!custom){custom=el('button','mode lab-interval');custom.type='button';custom.onclick=()=>setPomInterval(custom);intervals.append(custom);}
 custom.dataset.sec=String(m*60);custom.textContent=m+' min · Buddy';
 setPomInterval(custom);
 if(typeof playing!=='undefined'&&!playing)window.toggleTimer();
 return '';
}
function draftText(raw,fallback){const part=raw.match(/[:“"]\s*(.+?)[”"]?$|(?:tarefa|meta)\s+(?:de|para|chamada)\s+(.+)/i);return (part?.[1]||part?.[2]||fallback).trim().slice(0,85);}
const workKey='pombuddy_lab_work_items';
function saveWork(){const root=$('workTasks');if(!root)return;const rows=[...root.querySelectorAll('[data-lab-task]')];const items=rows.map(r=>({name:r.textContent.trim(),done:!!get('input',r)?.checked}));window.pbSafeStorage.setItem(workKey,JSON.stringify(items));}
const tasks=$('workTasks');
if(tasks){try{for(const item of JSON.parse(window.pbSafeStorage.getItem(workKey)||'[]')){if(typeof item.name!=='string')continue;const row=el('label','task');row.dataset.labTask='true';const box=el('input');box.type='checkbox';box.checked=!!item.done;row.append(box,document.createTextNode(item.name));tasks.append(row);}}catch{}tasks.addEventListener('change',saveWork);}
function addItem(type,name){
 const id=type==='meta'?'goalInput':'workInput', input=$(id);
 if(!input||!input.form)return 'Não encontrei o formulário nesta versão.';
 go(type==='meta'?'goals':'work');
 input.value=name;input.dispatchEvent(new Event('input',{bubbles:true}));
 const before=type==='meta'?null:tasks?.lastElementChild;
 input.form.requestSubmit();
 if(type==='tarefa'&&tasks?.lastElementChild&&tasks.lastElementChild!==before){tasks.lastElementChild.dataset.labTask='true';saveWork();}
 toast(type==='meta'?'Meta criada no PomBuddy Lab.':'Tarefa criada no PomBuddy Lab.');
 return '';
}
function agenda(name,min){
 const title=$('pbAgTitle');if(!title)return 'Não encontrei os campos da Agenda.';
 go('agenda');
 const ag=$('agenda');
 get('.ag-tabs button',ag)?.click();
 const open=[...ag.querySelectorAll('.ag-add,.ag-plus')].find(x=>x.getClientRects().length);
 if(open)open.click();
 const card=title.closest('.ag-form-card');if(card)card.hidden=false;
 const view=$('pbAgViewDate');const date=$('pbAgDate');
 if(view?.value&&date&&!date.value)date.value=view.value;
 title.value=name;
 const start=$('pbAgStart'),end=$('pbAgEnd');
 if(start&&end){
   const [h,m]=(start.value||'16:00').split(':').map(Number),mins=Math.min(h*60+m,1439-min);
   const hhmm=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
   start.value=hhmm(mins);end.value=hhmm(mins+min);
 }
 if($('pbAgType'))$('pbAgType').value='tarefa';
 title.scrollIntoView({block:'center'});title.focus();toast('Confira o dia e o horário antes de salvar.');
 return '';
}
function getSuggestion(k,input){
 const q=input.toLowerCase(), n=q.match(/(\d{1,3})\s*(?:min|m\b)/), min=n?Math.min(120,Math.max(5,Number(n[1]))):k==='leitura'?20:30;
 if(/meta/.test(q)||k==='metas'){
   const name=draftText(input,/leit/.test(q)?'Ler por 20 minutos':'Estudar por 30 minutos');
   return {text:'Que tal começar com uma meta simples? Você pode acompanhar o progresso em Metas.',action:['Criar meta: '+name,()=>addItem('meta',name)]};
 }
 if(/tarefa|afazer/.test(q)&&k==='trabalho'){
   const name=draftText(input,'Definir o próximo passo do trabalho');
   return {text:'Posso transformar isso numa tarefa na tela Trabalho.',action:['Criar tarefa: '+name,()=>addItem('tarefa',name)]};
 }
 if(k==='agenda'||/agenda|semana|reservar|planejar um bloco/.test(q)){
   const name=draftText(input,'Bloco de foco');
   return {text:'Preparei um bloco de '+min+' min. Na Agenda você pode conferir dia e horário antes de salvar.',action:['Revisar bloco na Agenda',()=>agenda(name,min)]};
 }
 if(k==='jogos'){
   return {text:'Entre partidas, faça uma pausa pra descansar os olhos e beber água. Seu cronômetro continua sob seu controle.',action:['Abrir controles de Jogos',()=>{go('games');return ''} ]};
 }
 if(k==='historico'&&!/próxima|proxima/.test(q)){
   const saved=typeof pbStats==='undefined'?[]:(pbStats?.sessionLog||[]);
   return {text:saved.length?'Neste navegador há '+saved.length+' sessão(ões) registrada(s). Experimente reservar um bloco curto e repetir no horário que funcionou melhor.':'Ainda não há sessões completas salvas. Comece com um bloco curto e volte aqui depois.',action:['Preparar estudo de '+min+' min',()=>focusAction('estudo',min)]};
 }
 const m=kind[k]?k:/\bler\b|leit/.test(q)?'leitura':/trabalh/.test(q)?'trabalho':'estudo';
 const edge=Math.max(1,Math.min(5,Math.floor(min/5)));
 const list=m==='leitura'?[edge+' min · Escolher onde começar',(min-edge*2)+' min · Ler com calma',edge+' min · Anotar uma ideia']:[edge+' min · Preparar o material',(min-edge*2)+' min · '+(m==='trabalho'?'Trabalhar na prioridade':'Praticar ou revisar'),edge+' min · Fechar a sessão'];
 return {text:'Você tem '+min+' min. Minha sugestão:',list,action:['Iniciar sessão de '+min+' min',()=>focusAction(m,min)]};
}
// Interpret common chat formatting as safe DOM nodes, never as injected HTML.
function renderBuddyText(target,text){
 const inline=(parent,line)=>{
  const parts=String(line).split(/(\*\*[^*\n]+\*\*|__[^_\n]+__|\x60[^\x60\n]+\x60|\*[^*\n]+\*)/g);
  for(const part of parts){
   if(!part)continue;
   const bold=/^(?:\*\*[^*\n]+\*\*|__[^_\n]+__)$/.test(part),code=/^\x60[^\x60\n]+\x60$/.test(part),italic=/^\*[^*\n]+\*$/.test(part);
   if(bold||code||italic)parent.append(el(bold?'strong':code?'code':'em','',part.slice(bold?2:1,bold?-2:-1)));
   else parent.append(document.createTextNode(part));
  }
 };
 let current=null;
 for(const raw of String(text).split(/\r?\n/)){
  const line=raw.trim();if(!line){current=null;continue;}
  const bullet=line.match(/^(?:[-*•]\s+|\d+[.)]\s+)(.+)$/);
  if(bullet){
   const tag=/^\d/.test(line)?'ol':'ul';
   if(current?.localName!==tag){current=el(tag);target.append(current);}
   const row=el('li');inline(row,bullet[1]);current.append(row);
  }else{
   current=null;const header=line.match(/^#{1,6}\s+(.+)$/),p=el('p');
   if(header){const bold=el('strong');inline(bold,header[1]);p.append(bold);}else inline(p,line);
   target.append(p);
  }
 }
}
function build(k,floating){
 const cfg=mode[k],root=el('section','lab-shell'), head=el('div','lab-head');
 root.setAttribute('aria-label',floating?'Buddy em '+cfg[0]:'Chat da Buddy IA');
 const avatar=el('img');avatar.alt='';avatar.src=({'Coala':'avatar-koala.png','Dinossauro':'avatar-dino.png'})[typeof pbProfile==='undefined'?'':pbProfile?.pet]||'avatar-cap.png';
 const title=el('div');title.append(el('strong','',floating?'Buddy · '+cfg[0]:'Buddy IA'),el('small','','PomBuddy Lab · demonstração local'));
 head.append(avatar,title);
 if(floating)head.append(btn('Fechar',()=>closePanel()));
 const thread=el('div','lab-thread');thread.setAttribute('role','log');thread.setAttribute('aria-label','Conversa');
 function msg(text,user,list){const b=el('div','lab-msg'+(user?' user':''));if(user)b.append(el('p','',text));else renderBuddyText(b,text);if(list){const ul=el('ul');list.forEach(x=>ul.append(el('li','',x)));b.append(ul);}thread.append(b);thread.scrollTop=thread.scrollHeight;}
 msg(cfg[1]);
 const chips=el('div','lab-chips'),form=el('form','lab-input'),input=el('input');input.placeholder='Escreva uma mensagem';input.setAttribute('aria-label','Mensagem pra Buddy');input.maxLength=250;
 function send(query){
  query=query.trim().slice(0,250);if(!query)return;
  msg(query,true);
  const isShortcut=cfg.slice(2).includes(query);
  const task=/^(?:(?:quero|pode|me ajuda a)\s+)?(?:criar (?:uma )?meta|criar (?:uma )?tarefa|planejar (?:um )?bloco|preparar (?:uma )?sessão|começar a estudar)\b/i.test(query);
  // This build has no authorized live Dify endpoint; do not pretend arbitrary chat is answered by the model.
  const answer=isShortcut||task?getSuggestion(k,query):{text:/^(oi|olá|ola|bom dia|boa tarde|boa noite)[!. ]*$/i.test(query)?'Oi! Neste Lab, a conversa com o Dify ainda não está conectada. Por enquanto, você pode usar os **atalhos abaixo** para testar as ações.':'A conversa com o Dify ainda não está conectada neste Lab, então não consigo responder a perguntas abertas. Os **atalhos abaixo** funcionam no modo de demonstração.'};
  msg(answer.text,false,answer.list);
  if(answer.action){const card=el('div','lab-action');const action=btn(answer.action[0],()=>{const err=answer.action[1]();if(err)msg(err);else action.disabled=true;},'lab-btn lab-main');card.append(el('p','','Só é aplicado quando você tocar.'),action);thread.append(card);}
  thread.scrollTop=thread.scrollHeight;
 }
 cfg.slice(2).forEach(x=>chips.append(btn(x,()=>send(x),'lab-chip')));
 const submit=el('button','lab-btn lab-main','Enviar');submit.type='submit';form.append(input,submit);form.onsubmit=e=>{e.preventDefault();send(input.value);input.value='';};
 root.append(head,thread,chips,form,el('p','lab-note','Respostas de demonstração. Não envia mensagens nem dados ao Dify.'));
 return {root,head,input};
}
function open(k,trigger){lastTrigger=trigger;if(panelUI)panelUI.root.remove();panelUI=build(k,true);panelUI.root.id='labPanel';document.body.append(panelUI.root);get('button',panelUI.head)?.focus();}
function contextAt(id,k){const s=$(id);if(!s)return;const line=el('div','lab-context');const b=btn('✦ Pedir ajuda à Buddy',()=>open(k||currentMode(),b));line.append(b);s.prepend(line);}
Object.entries(destinations).forEach(([s,k])=>{if(s!=='games')contextAt(s,k);});
const buddy=$('buddy');if(buddy){const old=[...buddy.children];old.forEach(x=>x.hidden=true);buddy.append(build('general',false).root);}
const icons={
 studies:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5M2 9v6"/>',
 home:'<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
 analytics:'<path d="M5 20v-5m7 5V9m7 11V4"/>',
 music:'<path d="M9 17V5l11-2v12"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 buddy:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.6-4.8A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 12h.01m3 0h.01m3 0h.01"/>',
 clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 goals:'<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 8-8m-3 0 3-3v3h3l-3 3"/>'
};
function homeIcon(name){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.85');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');s.innerHTML=icons[name];return s;}
const home=$('home');
const quick=get('#home .pb-home-quick>div');
if(home&&quick){
 home.classList.add('lab-home-compact');
 const actions=[...quick.children],work=actions.find(x=>x.dataset.screen==='work');
 if(work)work.hidden=true;
 const studies=actions.find(x=>x.dataset.screen==='studies');
 studies?.querySelector('img,svg')?.replaceWith(homeIcon('studies'));
 get('.app>header .pb-profile-entry')?.append(homeIcon('profile'));
 const buddyQuick=btn('Falar com a Buddy',()=>go('buddy'),'lab-quick-buddy');
 buddyQuick.replaceChildren(homeIcon('buddy'),el('span','','Falar com a Buddy'));
 quick.append(buddyQuick);
 // Keep the existing Reading handler (launches the correct Pomodoro mode).
 const art=get('.welcome img',home);if(art)art.alt='';
 const agendaAdd=get('.pb-da-add',home);if(agendaAdd)agendaAdd.setAttribute('aria-label','Marcar compromisso');
 const foot=get('.pb-da-foot button',home);if(foot)foot.textContent='Ver agenda →';
}
const dock=el('nav','lab-dock');dock.setAttribute('aria-label','Atalhos principais');
[['home','Início'],['analytics','Histórico'],['music','Música'],['profile','Perfil']].forEach(([s,name])=>{const b=btn(name,()=>go(s));b.replaceChildren(homeIcon(s),el('span','',name));b.dataset.labScreen=s;dock.append(b);});
const peek=el('img','lab-dock-peek');peek.alt='';peek.setAttribute('aria-hidden','true');dock.append(peek);
const menu=el('nav','lab-menu');menu.id='labMoreMenu';menu.setAttribute('aria-label','Mais telas do PomBuddy');menu.hidden=true;
function toggleMore(open,restore=false){menu.hidden=!open;more.setAttribute('aria-expanded',String(open));if(open)menu.firstElementChild?.focus();else if(restore)more.focus();}
[['pomodoro','Pomodoro'],['studies','Estudos'],['work','Trabalho'],['games','Jogos'],['agenda','Agenda'],['goals','Metas'],['friends','Amigos'],['buddy','Buddy IA'],['settings','Configurações']].forEach(([s,name])=>menu.append(btn(name,()=>go(s))));
const more=btn('',()=>toggleMore(menu.hidden),'lab-menu-open');more.append(homeIcon('menu'));more.setAttribute('aria-label','Mais telas');more.setAttribute('aria-expanded','false');more.setAttribute('aria-controls',menu.id);
get('.app>header')?.prepend(more);document.body.append(dock,menu);
// The existing room artwork and timer controls share the space above the dock.
const focusRooms=[...document.querySelectorAll(':is(#pomodoro,#games)>.pb-room')];
function fitFocusRooms(){
 const vv=window.visualViewport;
 const bottom=Math.min((vv?.offsetTop||0)+(vv?.height||innerHeight),dock.getClientRects().length?dock.getBoundingClientRect().top:innerHeight);
 const phone=matchMedia('(max-width:800px)').matches;
 for(const room of focusRooms){
  if(!room.parentElement.classList.contains('active')||!room.getClientRects().length)continue;
  const top=room.getBoundingClientRect().top+Math.max(0,window.scrollY);
  const height=Math.max(248,Math.floor(bottom-top-(phone?0:10)));
  room.style.setProperty('--lab-focus-height',height+'px');
  room.style.setProperty('--lab-ring-size',Math.floor(Math.min(phone?205:260,(phone?0.40:0.37)*room.clientWidth,0.32*(height-36)))+'px');
 }
}
// The menu can open Jogos even when the profile omits it from the other mode pickers.
const gameModeSelect=get('#games .pb-room-top select');
if(gameModeSelect){
 const keepGameSelected=()=>{
  if(![...gameModeSelect.options].some(o=>o.value==='jogos')){
   gameModeSelect.append(new Option('Jogos','jogos'));
   gameModeSelect.value='jogos';
  }
 };
 new MutationObserver(keepGameSelected).observe(gameModeSelect,{childList:true});
 keepGameSelected();
}
const focusFitObserver=new ResizeObserver(fitFocusRooms);
for(const room of focusRooms){
 room.classList.add('lab-focus-fit');
 focusFitObserver.observe(room);
}
focusFitObserver.observe(dock);
const appHeader=get('.app>header');if(appHeader)focusFitObserver.observe(appHeader);
window.addEventListener('resize',fitFocusRooms,{passive:true});
window.visualViewport?.addEventListener('resize',fitFocusRooms,{passive:true});
window.addEventListener('pageshow',fitFocusRooms);

const summary=get('#home .home-summary .stats');
let focusValue,goalsValue;
if(summary){
 const metrics=el('div','lab-home-metrics');
 for(const [icon,label] of [['clock','de foco'],['goals','metas concluídas']]){
  const cell=el('div','lab-home-metric'), body=el('div'), value=el('strong');
  if(icon==='clock')focusValue=value;else goalsValue=value;
  body.append(value,el('small','',label));cell.append(homeIcon(icon),body);metrics.append(cell);
 }
 summary.after(metrics);
}
function syncHome(){
 const profile=typeof pbProfile==='undefined'?null:pbProfile;
 const mascot=/coala/i.test(profile?.pet)?'koala':/dino/i.test(profile?.pet)?'dino':'cap';
 if(peek.dataset.pet!==mascot){peek.dataset.pet=mascot;peek.src=mascot==='cap'?'lab-cap-peek.webp':'avatar-'+mascot+'.png';}
 const heading=get('#home .welcome h1'), greeting=profile?.name&&profile.name!=='Visitante Lab'?'Olá, '+profile.name+'!':'Olá!';
 if(heading&&heading.textContent!==greeting)heading.textContent=greeting;
 const rows=[...document.querySelectorAll('#goalList input[type=checkbox]')];
 if(goalsValue){const value=rows.filter(x=>x.checked).length+' / '+rows.length;if(goalsValue.textContent!==value)goalsValue.textContent=value;}
 if(focusValue){const mins=Math.floor((typeof pbStats==='undefined'?0:Number(pbStats?.seconds)||0)/60);const value=mins<60?mins+' min':Math.floor(mins/60)+'h '+String(mins%60).padStart(2,'0')+'min';if(focusValue.textContent!==value)focusValue.textContent=value;}
}
const agendaList=$('pbDesktopAgendaList');
function compactAgenda(){for(const p of agendaList?.querySelectorAll(':scope > p')||[]){if(/^Nenhum compromisso/.test(p.textContent)&&p.textContent!=='Sem compromissos para hoje.')p.textContent='Sem compromissos para hoje.';}}
if(agendaList){new MutationObserver(compactAgenda).observe(agendaList,{childList:true,subtree:true});compactAgenda();}
const sync=()=>{let id=get('.screen.active')?.id;for(const b of dock.querySelectorAll('[data-lab-screen]')){if(b.dataset.labScreen===id)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}syncHome();};
const oldShow=window.show;window.show=function(id){closePanel(false);toggleMore(false);oldShow.call(this,id);sync();if(id==='pomodoro'||id==='games')requestAnimationFrame(fitFocusRooms);};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePanel();if(!menu.hidden)toggleMore(false,true);}});
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!more.contains(e.target))toggleMore(false);});
if(home){
 document.addEventListener('change',syncHome);
 const heading=get('.welcome h1',home);if(heading)new MutationObserver(syncHome).observe(heading,{childList:true});
 setInterval(()=>{if(home.classList.contains('active'))syncHome();},1200);
}
const login=$('pbLoginStep');
// A rotina usa um identificador local de teste, nunca o e-mail digitado.
function enterDemo(profile,openRoutine=false){
 window.pbSafeStorage.setItem('pombuddy_profile',JSON.stringify(profile));window.pbSafeStorage.setItem('pombuddy_intro_done','true');
 window.pbSafeStorage.setItem('pombuddy_survey_done','false');
 if(typeof pbSetProfile==='function')pbSetProfile(profile);
 $('pbFlow').hidden=true;go('home');
 if(openRoutine)window.pbLabOpenRoutine();
}
if(login){
 const flow=$('pbFlow'),oldForm=$('pbAuthForm'),message=$('pbAuthMessage'),petStep=$('pbPetStep');
 const form=oldForm.cloneNode(true);
 // Desconecta o cadastro legado, que gravava senhas no navegador.
 oldForm.replaceWith(form);
 $('pbCreate')?.remove();
 try{window.pbSafeStorage.removeItem('pombuddy_accounts');}catch{}
 form.autocomplete='off';
 const fields=[...form.querySelectorAll('input')];
 for(const field of fields){field.disabled=false;field.required=false;field.autocomplete='off';field.removeAttribute('name');}
 const nameField=form.querySelector('#pbName'),emailField=form.querySelector('#pbEmail'),
       passwordField=form.querySelector('#pbPassword'),submit=form.querySelector('#pbEnter');
 emailField.placeholder='teste@example.invalid';
 passwordField.placeholder='Digite uma senha fictícia';
 passwordField.autocomplete='new-password';
 passwordField.removeAttribute('minlength');
 const title=get('h1',login);
 const tabs=el('div','lab-entry-auth-tabs');
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Opções de acesso');
 const create=btn('Criar conta',()=>previewAuth('create'));
 const signIn=btn('Entrar',()=>previewAuth('signin'));
 tabs.append(create,signIn);
 form.before(tabs);
 let authMode, signupName='';
 const clearCredentials=()=>{emailField.value='';passwordField.value='';passwordField.setCustomValidity('');};
 function previewAuth(mode){
  const signup=mode==='create';
  if(mode!==authMode)clearCredentials();
  authMode=mode;
  create.setAttribute('aria-pressed',String(signup));
  signIn.setAttribute('aria-pressed',String(!signup));
  nameField.closest('label').hidden=!signup;
  for(const field of fields)field.required=signup;
  submit.hidden=!signup;
  submit.disabled=!signup;
  submit.textContent='Escolher mascote →';
  if(title)title.textContent=signup?'Crie sua conta':'Entre na sua conta';
  message.textContent=signup?'Preencha nome, e-mail e senha para continuar. Use e-mail e senha fictícios: eles não serão enviados nem salvos.':'Só para testar a digitação. Nenhuma conta é autenticada.';
 }
 previewAuth('create');
 nameField.addEventListener('input',()=>nameField.setCustomValidity(''));
 passwordField.addEventListener('input',()=>passwordField.setCustomValidity(''));
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(authMode!=='create')return;
  signupName=nameField.value.trim();
  if(!passwordField.value.trim()){
   passwordField.setCustomValidity('Digite uma senha fictícia para continuar.');
   passwordField.reportValidity();
   return;
  }
  if(!signupName){
   nameField.setCustomValidity('Digite o nome pelo qual quer ser chamado.');
   nameField.reportValidity();
   return;
  }
  clearCredentials();
  login.classList.remove('active');
  petStep.classList.add('active');
  $('pbStepCount').textContent='02 / 02';
  $('pbProg2').classList.add('on');
  $('pbBack').focus();
 });
 $('pbContinue').addEventListener('click',()=>{
  if(!signupName||!petStep.classList.contains('active'))return;
  const pet=get('.pb-pet.selected',petStep);
  enterDemo({name:signupName,email:'cadastro.lab@example.invalid',pet:pet.dataset.pet,emoji:pet.dataset.emoji},true);
  signupName='';
 });
 window.addEventListener('pagehide',clearCredentials);
 flow?.classList.add('lab-entry-v2');
 const heading=get('h1',login),desc=get('.pb-desc',login),note=get('.pb-note',login);
 const progress=el('div','lab-entry-step'),track=el('span','lab-entry-track');
 track.setAttribute('aria-hidden','true');
 progress.append(track,el('span','lab-entry-count','1 de 2'));
 login.prepend(progress);
 const ns='http://www.w3.org/2000/svg',trio=document.createElementNS(ns,'svg');
 trio.setAttribute('viewBox','74 126 876 306');
 trio.setAttribute('class','lab-entry-mascots');
 trio.setAttribute('role','img');
 trio.setAttribute('aria-label','Coala lendo, capivara dando oi e dinossauro com um lápis');
 const illustration=document.createElementNS(ns,'image');
 illustration.setAttribute('href','./pombuddy-trio-cadastro.webp');
 illustration.setAttribute('width','1024');illustration.setAttribute('height','1536');
 trio.append(illustration);
 const old=get('.pb-art',login);
 if(old)old.replaceWith(trio);else progress.after(trio);
 trio.after(el('p','lab-entry-name','PomBuddy'));
 const nameInput=$('pbName');
 if(nameInput){
  const text=[...nameInput.parentElement.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
  if(text)text.textContent='Nome';
  nameInput.placeholder='Como quer ser chamado?';
 }
 if(desc)desc.textContent='Organize sua rotina no seu ritmo.';
 if(message)form?.after(message);
 const guest=btn('Experimentar sem conta',()=>{clearCredentials();enterDemo({name:'Visitante Lab',email:'lab@example.invalid',pet:'Capivara',emoji:'🦫'});},'lab-entry-guest');
 message?.after(guest);
 if(note){note.textContent='Você pode experimentar sem conta ou testar o cadastro para montar sua rotina.';note.id='labEntryLocalNote';form?.setAttribute('aria-describedby',message.id+' '+note.id);}

}
sync();
})();

/* Buddy no questionário: reaproveita as artes do próprio Lab e preserva o fluxo. */
(()=>{
 const interview=document.getElementById('pbInterview'),body=document.getElementById('pbChatBody'),foot=document.getElementById('pbChatFoot');
 if(!interview||!body||!foot)return;
 const shell=body.parentElement;
 const prompts=["Como é sua vida atualmente?","A que horas você costuma acordar?","A que horas costuma dormir?","Conte como é sua semana, com seus horários reais. O que faz de segunda a domingo? Pode escrever em texto corrido, com aulas, trabalho, faculdade, refeições, deslocamentos e descansos. Vou transformar o que conseguir identificar em blocos na agenda.","Qual é sua principal prioridade agora?","Além do que você já contou, o que gostaria de encaixar nos horários livres? Não precisa repetir os compromissos anteriores.","Em que período você costuma se concentrar melhor?","O que mais dificulta seguir sua programação?","Qual duração de foco parece viável para começar?","Como você prefere receber lembretes?","Se um compromisso atrasar, o que o Buddy deve fazer?"];
 const compact=matchMedia('(max-width:849px)');
 const help=document.createElement('p');help.className='lab-desk-help';help.hidden=true;foot.before(help);
 const question=document.createElement('section');
 question.className='lab-question-panel';
 const dialogue=document.createElement('div');
 dialogue.className='lab-question-text';
 dialogue.setAttribute('role','heading');dialogue.setAttribute('aria-level','2');
 question.append(dialogue);question.hidden=true;
 const progress=document.getElementById('pbChatProgress');
 const meter=document.createElement('div');meter.className='lab-question-meter';meter.setAttribute('aria-hidden','true');
 meter.appendChild(document.createElement('i'));shell.querySelector('.pb-chat-head')?.append(meter);
 const selected=()=>foot.querySelectorAll('[data-lab-selected]');
 let settleEdit=0;
 const inputFocused=active=>foot.contains(active)&&active?.matches('textarea,input:not([type=checkbox]):not([type=radio])');
 const holdEditor=()=>{if(!interview.hasAttribute('data-lab-editing'))return;settleEdit=performance.now()+500;setTimeout(keepDeskVisible,520);};
 foot.addEventListener('pointerdown',e=>{if(e.target.closest('.pb-answer-area .pb-primary'))holdEditor();},true);
 function keepDeskVisible(){
  const active=document.activeElement;
  const editing=!interview.hidden&&compact.matches&&shell.dataset.labLayout==='scene'&&(inputFocused(active)||(performance.now()<settleEdit&&Boolean(foot.querySelector('#pbFreeAnswer'))));
  interview.toggleAttribute('data-lab-editing',Boolean(editing));
  if(!editing){interview.style.removeProperty('--lab-view-height');interview.style.removeProperty('--lab-view-top');return;}
  const vv=window.visualViewport, height=Math.round(vv?.height||window.innerHeight);
  interview.style.setProperty('--lab-view-height',height+'px');
  interview.style.setProperty('--lab-view-top',Math.max(0,Math.round(vv?.offsetTop||0))+'px');
  interview.toggleAttribute('data-lab-tight',height<330);
  if(shell.scrollTop) shell.scrollTop=0;
 }
 foot.addEventListener('focusin',keepDeskVisible);
 foot.addEventListener('focusout',()=>requestAnimationFrame(keepDeskVisible));
 window.addEventListener('resize',keepDeskVisible,{passive:true});
 window.visualViewport?.addEventListener('resize',keepDeskVisible,{passive:true});
 window.visualViewport?.addEventListener('scroll',keepDeskVisible,{passive:true});

 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width:700px)');
 const sprites={
  capivara:['avatar-cap.png','home-cap-buddy.png','room-mobile-capivara-estudar.webp'],
  coala:['avatar-koala.png','koala-laptop.png','room-mobile-coala-estudar.webp'],
  dinossauro:['avatar-dino.png','dino-laptop.png','room-mobile-dinossauro-estudar.webp']
 };
 let scene=null, speakEnd, replyWait, bypass=null;
 const clearReply=()=>{clearTimeout(replyWait);delete interview.dataset.labReply;selected().forEach(b=>delete b.dataset.labSelected);};
 function speakFor(ms){if(!scene||interview.dataset.labReply)return;clearTimeout(speakEnd);scene.dataset.labPose=reduce.matches?'waiting':'speaking';speakEnd=setTimeout(()=>{if(scene&&!interview.dataset.labReply)scene.dataset.labPose='waiting';},ms);}
 function wire(){
  const stage=body.querySelector('.pb-character-stage');
  if(!stage){
   if(scene&&!scene.isConnected){scene=null;dialogue.replaceChildren();question.hidden=true;help.hidden=true;delete shell.dataset.labLayout;clearReply();keepDeskVisible();}
   return;
  }
  if(stage===scene)return;
  const bubble=stage.querySelector('.pb-speech'),old=stage.querySelector('.pb-character-wrap');
  if(!bubble||!old)return;
  clearReply();clearTimeout(speakEnd);scene=stage;
  const raw=old.querySelector('img')?.alt||'Capivara';
  const key=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace('koala','coala');
  const [avatar,laptop,room]=sprites[key]||sprites.capivara;
  stage.dataset.labStage=key in sprites?key:'capivara';
  stage.style.setProperty('--lab-study-bg','url("'+room+'")');
  const n=progress?.textContent.match(/(\d+)\s+de\s+(\d+)/);
  if(n)meter.style.setProperty('--lab-progress',Math.min(100,100*Number(n[1])/Number(n[2]))+'%');
  const whole=prompts[Number(n?.[1])-1]||bubble.textContent.trim();
  const detail=whole.indexOf('? ');
  const full=detail<0?whole:whole.slice(0,detail+1);
  help.textContent=detail<0?'':whole.slice(detail+2);help.hidden=detail<0;
  const copy=document.createElement('span');copy.className='lab-question-copy';
  const visible=document.createElement('span');visible.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.className='lab-survey-a11y';label.textContent=full;
  const words=full.match(/\S+\s*/g)||[];
  const pause=words.length?Math.min(43,840/words.length):0;
  words.forEach((word,i)=>{const w=document.createElement('span');w.className='lab-survey-word';w.textContent=word;w.style.animationDelay=(i*pause)+'ms';visible.append(w);});
  copy.append(label,visible);
  dialogue.replaceChildren(copy);question.hidden=false;
  bubble.remove();stage.append(question);shell.dataset.labLayout='scene';
  settleEdit=0;body.scrollTop=0;foot.scrollTop=0;keepDeskVisible();
  const pet=document.createElement('div');pet.className='lab-survey-pet';pet.setAttribute('aria-hidden','true');
  const face=new Image();face.src=avatar;face.alt='';face.className='lab-survey-face';
  const desk=new Image();desk.src=laptop;desk.alt='';desk.className='lab-survey-desk';
  const mouth=document.createElement('i');mouth.className='lab-survey-mouth';
  const keys=document.createElement('span');keys.className='lab-survey-keys';keys.textContent='⌨';
  if(stage.dataset.labStage==='capivara'){
   const pose=document.createElement('div');pose.className='lab-desk-art';pose.setAttribute('aria-hidden','true');stage.prepend(pose);
  }else pet.append(face,desk,mouth,keys);
  const caption=document.createElement('span');caption.className='lab-survey-status';caption.setAttribute('role','status');caption.textContent='Anotando sua resposta…';
  old.hidden=true;
  if(stage.dataset.labStage!=='capivara')stage.append(pet);
  stage.append(caption);stage.dataset.labPose='waiting';
  speakFor(words.length*pause+260);
 }
 new MutationObserver(wire).observe(body,{childList:true});
 new MutationObserver(()=>{if(interview.dataset.labReply&&foot.querySelector('.pb-ad-select')&&!foot.contains(bypass)){clearReply();if(scene)scene.dataset.labPose='waiting';}}).observe(foot,{childList:true,subtree:true});
 foot.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b===bypass){bypass=null;return;}
  if(!scene?.isConnected||interview.hidden)return;
  const quiz=b.matches('.pb-option,.pb-answer-area .pb-primary')||(b.textContent.trim()==='Continuar'&&foot.querySelector('.pb-ad-select'));
  if(!quiz)return;
  const input=foot.querySelector('#pbFreeAnswer');
  if(input&&!input.value.replace(/[\u202A-\u202E\u2066-\u2069]/g,'').trim())return;
  if(interview.dataset.labReply){e.preventDefault();e.stopImmediatePropagation();return;}
  if(reduce.matches)return;
  e.preventDefault();e.stopImmediatePropagation();
  const step=scene;
  const nextIsEducation=b.matches('.pb-option')&&progress?.textContent.trim().startsWith('1 de ');
  interview.dataset.labReply='busy'; if(b.matches('.pb-option'))b.dataset.labSelected='true'; step.dataset.labPose='typing';
  setTimeout(()=>{
   if(interview.hidden||scene!==step||!b.isConnected){clearReply();return;}
   settleEdit=0;
   if(input&&document.activeElement===input)input.blur();
   keepDeskVisible();
   bypass=b;b.click();bypass=null;
   if(!b.isConnected&&scene===step){clearReply();step.dataset.labPose='waiting';}
  },phone.matches&&!nextIsEducation?160:570);
  replyWait=setTimeout(()=>{clearReply();if(scene===step&&step.isConnected)step.dataset.labPose='waiting';},1900);
 },true);
})();

// Load the progressively enhanced modal after the original timers and controls exist.
(()=>{
 const script=document.createElement('script');
 script.src=new URL('lab-timer-options.js',document.currentScript.src).href;
 document.head.append(script);
})();

// Compact Estudos layout: reuse the existing library, profile, and shortcut handlers.
(()=>{
 const root=document.getElementById('studies');
 const find=(s,within=root)=>within?.querySelector(s);
 const grid=find('.pb-study-grid'),tools=find('.quickbar-card'),carousel=find('#lessonCarousel'),
       lessons=find('#pbLessons'),list=find('#pbLessonList'),feature=find('#lessonFeature'),
       profile=find('#pbEduProfile'),extras=find('.study-bottom'),materials=extras?.firstElementChild,
       checklist=extras?.lastElementChild;
 const toolGrid=find('.quick-links',tools),toolHead=find('h2',tools);
 if(![grid,tools,carousel,lessons,list,feature,profile,extras,materials,checklist,toolGrid,toolHead].every(Boolean))return;
 const library=carousel.closest('.lesson-card');
 if(!library)return;
 function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;}
 const section=(id,label,node,icon)=>{
  const item=el('details','lab-study-fold'),head=el('summary');
  item.id=id;head.append(el('span','lab-study-fold-icon',icon),el('span','',label));
  head.firstElementChild.setAttribute('aria-hidden','true');
  node.before(item);item.append(head,node);return item;
 };
 toolHead.textContent='Ferramentas';
 const edit=el('button','lab-study-edit','Editar');edit.type='button';edit.setAttribute('aria-expanded','false');
 toolGrid.id='labStudyTools';
 edit.setAttribute('aria-controls',toolGrid.id);
 toolHead.after(edit);
 const setEdit=(on)=>{tools.classList.toggle('lab-study-editing',on);edit.textContent=on?'Concluir':'Editar';edit.setAttribute('aria-expanded',String(on));};
 edit.addEventListener('click',()=>setEdit(!tools.classList.contains('lab-study-editing')));
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&tools.classList.contains('lab-study-editing')){setEdit(false);edit.focus();}});
 carousel.tabIndex=0;carousel.setAttribute('role','region');carousel.setAttribute('aria-label','Matérias das videoaulas');
 const nav=el('div','lab-study-carousel-nav');
 for(const [step,symbol,label] of [[-1,'‹','Rolar para a esquerda'],[1,'›','Rolar para a direita']]){
  const arrow=el('button','lab-study-carousel-arrow',symbol);arrow.type='button';arrow.setAttribute('aria-label',label);arrow.setAttribute('aria-controls',carousel.id);
  arrow.addEventListener('click',()=>carousel.scrollBy({left:step*Math.max(115,Math.floor(carousel.clientWidth*.67)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));nav.append(arrow);
 }
 carousel.before(nav);
 const lessonsHead=el('div','lab-study-lessons-head'),subjectTitle=el('strong');
 const closeLessons=el('button','','Fechar aulas');closeLessons.type='button';closeLessons.setAttribute('aria-controls',lessons.id);
 lessonsHead.append(subjectTitle,closeLessons);lessons.prepend(lessonsHead);
 const title=find('h2',library);if(title)title.textContent='Videoaulas';
 for(const old of library.querySelectorAll('button[aria-label="Matéria anterior"],button[aria-label="Próxima matéria"]'))old.hidden=true;
 const studyTitle=find('.title'),studyHelp=find(':scope>.lab-context');if(studyTitle&&studyHelp)studyTitle.after(studyHelp);
 const libIntro=find('p',library);if(libIntro)libIntro.textContent='Deslize para o lado e toque numa matéria.';
 const detail=section('labStudyProfile','Personalizar videoaulas',profile,'🎓');
 section('labStudyMaterials','Materiais de apoio',materials,'🗂');
 section('labStudyChecklist','Checklist de estudos',checklist,'☑');
 const profileHint=find('.pb-edu-hint',profile);if(profileHint)profileHint.textContent='Escolha o nível, o ano e as matérias da sua biblioteca. No técnico e na faculdade, você também pode selecionar o curso.';
 const right=el('div','lab-study-secondary'), left=el('div','lab-study-primary');
 library.append(lessons);
 left.append(tools,library);
 right.append(detail,...extras.querySelectorAll(':scope > details'));
 extras.hidden=true;feature.hidden=true;lessons.hidden=true;
 grid.prepend(left,right);
 let open=false;
 const activeTile=()=>carousel.querySelector('.lesson-tile.active');
 function bringIntoView(tile,focus=false){
  if(!tile)return;
  const r=tile.getBoundingClientRect(),box=carousel.getBoundingClientRect();
  if(r.left<box.left)carousel.scrollLeft+=r.left-box.left-6;
  else if(r.right>box.right)carousel.scrollLeft+=r.right-box.right+6;
  if(focus)tile.focus({preventScroll:true});
 }
 function syncSubjects(){
  const buttons=[...carousel.querySelectorAll('button.lesson-tile')];
  for(const tile of buttons){tile.setAttribute('aria-pressed',String(open&&tile.classList.contains('active')));tile.setAttribute('aria-controls',lessons.id);}
  const noSubjects=!buttons.length;
  nav.hidden=noSubjects;carousel.hidden=noSubjects;
  let empty=library.querySelector('.lab-study-no-subjects');
  if(noSubjects&&!empty){empty=el('p','lab-study-no-subjects','Adicione uma matéria em “Personalizar videoaulas”.');carousel.after(empty);}
  else if(!noSubjects)empty?.remove();
  lessons.hidden=!open||noSubjects;
  library.classList.toggle('lab-study-library-open',open&&!noSubjects);
  subjectTitle.textContent=activeTile()?.querySelector('b')?.textContent||'Aulas';
 }
 carousel.addEventListener('click',e=>{
  if(!e.target.closest('.lesson-tile'))return;
  open=true;syncSubjects();bringIntoView(activeTile(),true);
 });
 closeLessons.addEventListener('click',()=>{open=false;syncSubjects();bringIntoView(activeTile(),true);});
 carousel.addEventListener('keydown',e=>{
  if(e.target!==carousel||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();carousel.scrollBy({left:e.key==='ArrowLeft'?-135:135,behavior:'auto'});
 });
 function syncRows(){
  const rows=[...list.querySelectorAll('.pb-lesson-row')];
  rows.forEach((row,i)=>{
   const topic=row.querySelector('span'),link=row.querySelector('a'),check=row.querySelector('input');
   if(check&&topic)check.setAttribute('aria-label','Concluir: '+topic.textContent);
   if(link&&topic){link.setAttribute('aria-label','Buscar videoaula: '+topic.textContent);link.textContent='Ver aula';}
   if(i===0&&topic&&!row.querySelector('.lab-study-feature-label'))topic.after(el('small','lab-study-feature-label','Em destaque'));
  });
  if(!rows.length&&!list.querySelector('.lab-study-empty')){
   const p=el('p','lab-study-empty','Adicione uma matéria em “Personalizar videoaulas”.');
   list.append(p);
  }
 }
 new MutationObserver(syncSubjects).observe(carousel,{childList:true});
 new MutationObserver(syncRows).observe(list,{childList:true});
 document.addEventListener('click',e=>{
  const action=e.target.closest('#pbAdaptiveSettings button');
  if(action?.textContent.trim()==='Configurar perfil educacional')detail.open=true;
 },true);
 syncSubjects();syncRows();
 root.classList.add('lab-studies');
})();

// Enhance only the Estudos checklist after its disclosure has been created.
(()=>{
 const script=document.createElement('script');
 script.src=new URL('lab-study-checklist.js',document.currentScript.src).href;
 document.head.append(script);
})();

(()=>{
 const script=document.createElement('script');
 script.src=new URL('lab-study-materials.js',document.currentScript.src).href;
 document.head.append(script);
})();

// The desktop edition is kept apart from shared/mobile UI and loaded in document order.
(()=>{
 const base=new URL('desktop/',document.currentScript.src);
 for(const name of ['pc-wave-hydration','pc-wave-timers','pc-wave-home','pc-wave-agenda','pc-study-analytics']){
  const script=document.createElement('script');script.async=false;
  script.src=new URL(name+'.js',base).href;document.head.append(script);
 }
})();
