
(()=>{
 const $=id=>document.getElementById(id);
 const flow=$('pbFlow'),login=$('pbLoginStep'),petStep=$('pbPetStep'),interview=$('pbInterview');
 let mode='login',pendingUser=null,chosen={name:'Capivara',emoji:'🦫'},surveyIndex=0,answers={};
 const questions=[
 {key:'stage',q:'Como é sua vida atualmente?',opts:['Ensino fundamental','Ensino médio','Ensino Médio + Técnico','Ensino Técnico','Faculdade','Trabalho','Estudo e trabalho','Outra situação']},
 {key:'wake',q:'A que horas você costuma acordar?',free:true,placeholder:'Ex.: 06:30'},
 {key:'sleep',q:'A que horas costuma dormir?',free:true,placeholder:'Ex.: 22:30'},
 {key:'fixed',q:'Conte como é sua semana, com seus horários reais. O que faz de segunda a domingo? Pode escrever em texto corrido, com aulas, trabalho, faculdade, refeições, deslocamentos e descansos. Vou transformar o que conseguir identificar em blocos na agenda.',free:true,placeholder:'Ex.: de segunda a sexta acordo 6h, pego ônibus às 7h, faculdade das 8h às 12h. Segunda e quarta academia das 18h às 19h. Sábado trabalho das 9h às 13h.'},
 {key:'focus',q:'Qual é sua principal prioridade agora?',opts:['Estudar','Trabalhar','Estudar e trabalhar','Organizar tarefas pessoais','Equilibrar tudo']},
 {key:'tasks',q:'Além do que você já contou, o que gostaria de encaixar nos horários livres? Não precisa repetir os compromissos anteriores.',free:true,placeholder:'Ex.: estudar matemática por 1h nas terças e quintas; ler por 30 minutos à noite. Se não tiver nada, escreva: nenhuma.'},
 {key:'energy',q:'Em que período você costuma se concentrar melhor?',opts:['Manhã','Tarde','Noite','Madrugada','Varia bastante']},
 {key:'difficulty',q:'O que mais dificulta seguir sua programação?',opts:['Começar as tarefas','Perco a noção do tempo','Me distraio facilmente','Tenho dificuldade de terminar','Imprevistos mudam tudo']},
 {key:'blocks',q:'Qual duração de foco parece viável para começar?',opts:['10 minutos','15 minutos','25 minutos','40 minutos','Não sei ainda']},
 {key:'reminders',q:'Como você prefere receber lembretes?',opts:['Na hora','5 minutos antes','15 minutos antes','Poucos lembretes']},
 {key:'flex',q:'Se um compromisso atrasar, o que o Buddy deve fazer?',opts:['Sugerir reorganizar o dia','Me perguntar antes de alterar','Só me avisar']}
 ];
 function accounts(){try{return JSON.parse(pbSafeStorage.getItem('pombuddy_accounts')||'{}')||{}}catch(e){return {}}}
 function showStep(which){login.classList.toggle('active',which==='login');petStep.classList.toggle('active',which==='pet');$('pbStepCount').textContent=which==='login'?'01 / 02':'02 / 02';$('pbProg2').classList.toggle('on',which==='pet')}
 $('pbCreate').addEventListener('click',()=>{mode=mode==='login'?'create':'login';$('pbEnter').textContent=mode==='create'?'Criar conta':'Entrar';$('pbCreate').textContent=mode==='create'?'Já tenho uma conta':'Criar conta';$('pbPassword').autocomplete=mode==='create'?'new-password':'current-password';$('pbAuthMessage').textContent=mode==='create'?'Escolha seu nome, e-mail e senha para criar sua conta.':''});
 $('pbAuthForm').addEventListener('submit',e=>{e.preventDefault();const name=$('pbName').value.trim(),email=$('pbEmail').value.trim().toLowerCase(),pass=$('pbPassword').value; if(!name||!email||pass.length<4){$('pbAuthMessage').textContent='Preencha seu nome, e-mail e uma senha com pelo menos 4 caracteres.';return}let data=accounts();if(mode==='create'){if(data[email]){$('pbAuthMessage').textContent='Este e-mail já tem uma conta. Use Entrar ou outro e-mail.';return}data[email]={name,password:pass};try{pbSafeStorage.setItem('pombuddy_accounts',JSON.stringify(data))}catch(err){$('pbAuthMessage').textContent='Não consegui salvar os dados neste navegador.';return}}else{if(!data[email]||data[email].password!==pass){$('pbAuthMessage').textContent='Não encontrei essa conta. Se for seu primeiro acesso, toque em Criar conta.';return}if(data[email].name!==name){$('pbAuthMessage').textContent='O nome não corresponde a essa conta. Confira como cadastrou.';return}}pendingUser={name,email};$('pbAuthMessage').textContent='';const saved=buddyProfile();if(saved?.email===email){pbSafeStorage.setItem('pombuddy_intro_done','true');flow.hidden=true;if(typeof pbSetProfile==='function')pbSetProfile(saved);if(pbSafeStorage.getItem('pombuddy_survey_done')==='true'){show('home')}else if(pbSafeStorage.getItem('pombuddy_intro_done')==='true'){openInterview()}else{window.startBuddyTour()}return}showStep('pet')});
 $('pbBack').addEventListener('click',()=>showStep('login'));
 document.querySelectorAll('.pb-pet').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.pb-pet').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});b.classList.add('selected');b.setAttribute('aria-pressed','true');chosen={name:b.dataset.pet,emoji:b.dataset.emoji}}));
 function personalizeTour(){if(typeof buddyTourSteps!=='undefined'&&buddyTourSteps.length){buddyTourSteps[0].title='Olá, '+pendingUser.name+'! Eu sou o Buddy 🐾';buddyTourSteps[0].text='Seja muito bem-vindo ao PomBuddy, '+pendingUser.name+'! Eu sou o Buddy, seu companheiro por aqui. Agora vou te apresentar cada cantinho do site e mostrar como posso ajudar você.';}}
 $('pbContinue').addEventListener('click',()=>{if(!pendingUser)return;const profile={name:pendingUser.name,email:pendingUser.email,pet:chosen.name,emoji:chosen.emoji};try{pbSafeStorage.setItem('pombuddy_profile',JSON.stringify(profile));pbSafeStorage.setItem('pombuddy_intro_done','true');pbSafeStorage.setItem('pombuddy_survey_done','false')}catch(e){}if(typeof pbSetProfile==='function')pbSetProfile(profile);flow.hidden=true;personalizeTour();setTimeout(()=>{if(typeof window.startBuddyTour==='function')window.startBuddyTour()},180)});
 function buddyProfile(){try{return JSON.parse(pbSafeStorage.getItem('pombuddy_profile')||'null')}catch(e){return null}}
 window.pbLabOpenRoutine=()=>openInterview();
 function openInterview(){const p=buddyProfile()||{name:'',pet:'Buddy',emoji:'🐾'};$('pbChatAvatar').textContent=p.emoji;$('pbChatName').textContent=p.pet+' · Buddy';interview.hidden=false;surveyIndex=0;answers={};try{const draft=JSON.parse(pbSafeStorage.getItem('pb_draft_'+p.email)||'null');if(draft){answers=draft.answers||{};surveyIndex=Math.min(questions.length-1,Math.max(0,draft.index||0))}}catch(e){}renderQuestion()}
 function addBubble(text,who){const el=document.createElement('div');el.className='pb-bubble '+who;el.textContent=text;$('pbChatBody').appendChild(el);$('pbChatBody').scrollTop=$('pbChatBody').scrollHeight}
 
 function renderQuestionDesktop(){
   const q=questions[surveyIndex],p=buddyProfile()||{name:'',pet:'Buddy',emoji:'🐾'};
   $('pbChatProgress').textContent=(surveyIndex+1)+' de '+questions.length;
   $('pbChatBody').innerHTML='';
   const stage=document.createElement('div');stage.className='pb-character-stage';
   const animal=document.createElement('div');animal.className='pb-character-wrap is-writing';const img=document.createElement('img');img.className='pb-character-art';img.src=mascotAsset(p.pet,"trabalhar");img.alt=p.pet;img.draggable=false;const laptop=document.createElement('div');laptop.className='pb-mini-laptop';laptop.innerHTML='<span>✎</span><i></i>';animal.append(img);
   const bubble=document.createElement('div');bubble.className='pb-speech';
   bubble.textContent=(surveyIndex===0?'Oi, '+p.name+'! Agora que você já conhece o PomBuddy, quero entender um pouquinho da sua rotina. ':(["Certo! Vamos organizar isso juntos. ", "Legal! Vamos continuar. ", "Estou começando a entender sua rotina. ", "Vamos respeitar o seu ritmo. ", "Certo, vamos ao próximo passo. ", "Vamos encontrar espaço para o que importa. ", "Estamos avançando! ", "Obrigado por compartilhar. ", "Vamos ajustar os detalhes. ", "Estamos quase terminando! "][(surveyIndex-1)%10]))+q.q;
   stage.append(animal,bubble);$('pbChatBody').appendChild(stage);
   const foot=$('pbChatFoot');foot.innerHTML='';
   const panel=document.createElement('div');panel.className='pb-answer-panel';
   const label=document.createElement('div');label.className='pb-answer-label';label.textContent=q.free?'Me conta um pouquinho:':'Escolha uma opção';
   panel.appendChild(label);
   if(q.free){
     const wrap=document.createElement('div');wrap.className='pb-answer-area';
     const input=document.createElement('textarea');input.id='pbFreeAnswer';input.maxLength=3000;input.rows=5;input.placeholder=q.placeholder;input.setAttribute('aria-label','Sua resposta');input.dir='auto';
     const btn=document.createElement('button');btn.className='pb-primary';btn.textContent='Enviar resposta';
     btn.addEventListener('click',()=>{const v=input.value.trim();if(!v){input.focus();return}answer(v)});
     wrap.append(input,btn);panel.appendChild(wrap);
   }else{
     const opts=document.createElement('div');opts.className='pb-options';
     q.opts.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='pb-option';b.textContent=v;b.addEventListener('click',()=>answer(v));opts.appendChild(b)});
     panel.appendChild(opts);
   }
   foot.appendChild(panel);
 }
 const POMBUDDY_ASSETS={"Capivara":{"leitura":"PB_ASSET_77164cd1f385d11ee9ce4cff","estudar":"PB_ASSET_d0ce77f471319e70f2ebe441","trabalhar":"PB_ASSET_b6569795ca64b22a96ef6874","jogos":"PB_ASSET_38c19bfbd9348184eb6d494c"},"Coala":{"leitura":"PB_ASSET_03c2d15f12e11d07c9e48420","estudar":"PB_ASSET_91dcd7b7df9cfd772ec99800","trabalhar":"PB_ASSET_1d0668964b34e2a80fde4af6","jogos":"PB_ASSET_a8c735e7c01b1c86196ea0f1"},"Dinossauro":{"leitura":"PB_ASSET_dc1f4338f751d9ed481d6612","estudar":"PB_ASSET_a89001d8b09f77beb7109300","trabalhar":"PB_ASSET_5e56f66a3a5461019a64d09d","jogos":"PB_ASSET_2518a22b4f19d2ff34986052"}};
function mascotAsset(name,kind="trabalhar"){const n=String(name||"Capivara");const a=POMBUDDY_ASSETS[n]||POMBUDDY_ASSETS.Capivara;return a[kind]||a.trabalhar;}
window.mascotAsset=mascotAsset;
function typeSpeech(el,text){const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;el.textContent='';if(reduced){el.textContent=text;return}let i=0;const step=()=>{el.textContent=text.slice(0,i);i+=2;if(i<=text.length)setTimeout(step,17);else el.textContent=text};step()}
  function renderQuestion(){
  if(!window.matchMedia('(max-width:700px)').matches){renderQuestionDesktop();return}
   const q=questions[surveyIndex],p=buddyProfile()||{name:'',pet:'Buddy',emoji:'🐾'};$('pbChatProgress').textContent=(surveyIndex+1)+' de '+questions.length;$('pbChatBody').innerHTML='';
   const stage=document.createElement('div');stage.className='pb-character-stage';const animal=document.createElement('div');animal.className='pb-character-wrap';
   if(window.matchMedia('(max-width:700px)').matches){const img=document.createElement('img');img.className='pb-character-art';img.src=mascotAsset(p.pet,"trabalhar");img.alt=p.pet;img.draggable=false;const laptop=document.createElement('div');laptop.className='pb-mini-laptop';laptop.innerHTML='<span>✎</span><i></i>';animal.append(img)}else{const fallback=document.createElement('div');fallback.className='pb-character';fallback.textContent=p.emoji||'🐾';animal.appendChild(fallback)}
   const bubble=document.createElement('div');bubble.className='pb-speech';bubble.setAttribute('aria-live','polite');const intro=surveyIndex===0?'Oi, '+p.name+'! Eu sou o Buddy. Quero montar uma rotina que caiba na sua vida de verdade. ':(["Certo! Vamos organizar isso juntos. ", "Legal! Vamos continuar. ", "Estou começando a entender sua rotina. ", "Vamos respeitar o seu ritmo. ", "Certo, vamos ao próximo passo. ", "Vamos encontrar espaço para o que importa. ", "Estamos avançando! ", "Obrigado por compartilhar. ", "Vamos ajustar os detalhes. ", "Estamos quase terminando! "][(surveyIndex-1)%10]);stage.append(animal,bubble);$('pbChatBody').appendChild(stage);
   const foot=$('pbChatFoot');foot.innerHTML='';const panel=document.createElement('div');panel.className='pb-answer-panel';const label=document.createElement('div');label.className='pb-answer-label';label.textContent=q.free?'Pode escrever como você falaria comigo:':'Escolha a opção que mais combina com você:';panel.appendChild(label);
   if(q.free){const wrap=document.createElement('div');wrap.className='pb-answer-area';const input=document.createElement('textarea');input.id='pbFreeAnswer';input.maxLength=3000;input.rows=4;input.placeholder=q.placeholder;input.setAttribute('aria-label','Sua resposta');input.dir='auto';const btn=document.createElement('button');btn.className='pb-primary';btn.textContent='Enviar resposta';btn.addEventListener('click',()=>{const v=input.value.replace(/[\u202A-\u202E\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim();if(!v){input.focus();return}answer(v)});wrap.append(input,btn);panel.appendChild(wrap)}else{const opts=document.createElement('div');opts.className='pb-options';q.opts.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='pb-option';b.textContent=v;b.addEventListener('click',()=>answer(v));opts.appendChild(b)});panel.appendChild(opts)}foot.appendChild(panel);
   animal.classList.add('is-writing');setTimeout(()=>{animal.classList.remove('is-writing');animal.classList.add('is-speaking');typeSpeech(bubble,intro+q.q)},850)
  }
  function answer(value,confirmed=false){const q=questions[surveyIndex];if(q.key==='stage'&&!confirmed&&window.pbAskEducation){window.pbAskEducation(value,()=>answer(value,true));return;}answers[q.key]=value;addBubble(value,'user');if(q.free&&window.pbBuddySurveyReply)window.pbBuddySurveyReply({question:q.q,answer:value,answers:{...answers},nextIndex:surveyIndex+1});surveyIndex++;pbSafeStorage.setItem('pb_draft_'+buddyProfile()?.email,JSON.stringify({answers,index:surveyIndex}));const mobile=window.matchMedia('(max-width:700px)').matches;if(mobile){const animal=document.querySelector('#pbChatBody .pb-character-wrap');if(animal){animal.classList.remove('is-speaking');animal.classList.add('is-writing')}const next=surveyIndex<questions.length?renderQuestion:buildRoutine;setTimeout(next,850)}else if(surveyIndex<questions.length){setTimeout(renderQuestion,220)}else{setTimeout(buildRoutine,350)}}
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parseClock(v, fallback){const m=String(v||'').match(/(?:^|\D)([01]?\d|2[0-3])[:h]([0-5]\d)(?!\d)/i);if(m)return (+m[1])*60+(+m[2]);const n=String(v||'').trim().match(/^(\d{1,2})$/);return n&&+n[1]<24?+n[1]*60:fallback}
function fmt(min){min=(min+1440)%1440;return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')}
function pbNorm(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function pbDays(line){const t=pbNorm(line);if(/(?:todos? os dias|todo dia|diariamente|cada dia|segunda a domingo|semana inteira)/.test(t))return [0,1,2,3,4,5,6];if(/(?:segunda|seg)\s*(?:a|ate|-)\s*(?:sexta|sex)/.test(t)||/dias uteis/.test(t))return [1,2,3,4,5];if(/(?:segunda|seg)\s*(?:a|ate|-)\s*(?:sabado|sab)/.test(t))return [1,2,3,4,5,6];const names=['domingo','segunda','terca','quarta','quinta','sexta','sabado'];return names.map((n,i)=>new RegExp('\\b'+n+'s?(?:-feira)?\\b').test(t)?i:-1).filter(i=>i>=0)}
function pbClock(raw){const m=String(raw||'').match(/^(\d{1,2})(?:\s*[:h]\s*(\d{1,2})|\s*h)?\s*(?:horas?)?$/i);if(!m)return null;const h=+m[1],min=+(m[2]||0);return h<24&&min<60?h*60+min:null}
function pbSegments(raw){return String(raw||'').replace(/\r/g,'\n').split(/\n|[;.!?]+|,\s*(?=(?:de |das |a partir|segunda|terca|terça|quarta|quinta|sexta|sabado|sábado|domingo|faculdade|trabalho|academia|estudo|aula|onibus|ônibus|consulta))/i).map(x=>x.trim()).filter(Boolean)}
function pbParseNarrative(raw){
 const text=pbNorm(raw).replace(/(acordo)\s+as\s+(\d{1,2}:\d{2})\s+me arrumo\s+ate\s+as\s+(\d{1,2}:\d{2})/g,"$1 e me arrumo das $2 ate as $3"),items=[],unread=[]; let days=[0,1,2,3,4,5,6],cursor=0,scope=0;
 const dayRe=/\b(?:(?:de |aos? |nas? |nos? )?(?:segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:-feira)?(?:\s+(?:a|ate|e)\s+(?:segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:-feira)?)?|todos os dias|diariamente|dias uteis)\b/g;
 const scopes=[...text.matchAll(dayRe)];
 const clock='(?:[01]?\\d|2[0-3])(?:\\s*[:h]\\s*[0-5]\\d|\\s*h(?:oras?)?)';
 const re=new RegExp('('+clock+')(?:\\s*(?:ate(?:\\s+as)?|as|a|[-–])\\s*('+clock+'))?','g');
 const mins=x=>{const m=x.match(/(\d+)(?:\s*[:h]\s*(\d+))?/);return +m[1]*60+ +(m[2]||0)};
 for(const m of text.matchAll(re)){
 let label=text.slice(cursor,m.index);for(const d of scopes.filter(d=>d.index>=cursor&&d.index<m.index)){days=pbDays(d[0]);scope++;label=text.slice(d.index+d[0].length,m.index)}
 label=label.replace(/^[\s,.;]+|\b(?:eu|tenho|quero)\b/g,' ').replace(/\s+(?:das|as|de|a partir das)\s*$/,'').replace(/^\s*(?:e\s+)?/,'').trim();
 const start=mins(m[1]),end=m[2]?mins(m[2]):start;cursor=m.index+m[0].length;
 if(!label){const prev=items.filter(x=>x.scope===scope&&x.end===start);if(prev.length)continue;unread.push('Atividade não identificada às '+fmt(start));continue}
 const titles=[[/acordo.*me arrumo/,'Acordar e se arrumar'],[/^acordo$/,'Acordar'],[/cachorr|passe.*cao/,'Passear com a cachorrinha'],[/arrum.*casa|limp.*casa/,'Arrumar a casa'],[/arrum.*escola/,'Se arrumar para a escola'],[/programacao/,'Estudar programação'],[/^estud[oa]r?$/,'Estudar'],[/curso/,'Curso'],[/escola/,'Escola']];
 const title=titles.find(x=>x[0].test(label))?.[1]||label.charAt(0).toUpperCase()+label.slice(1);
 if(end<start){unread.push('Confirme o horário de '+title);continue}for(const day of days)items.push({title,start,end,point:!m[2],fixed:true,days:[day],scope,priority:7-days.length});
 }
 // Later, narrower day commitments override conflicting general blocks.
 const result=[];for(let day=0;day<7;day++){const accepted=[];for(const x of items.filter(x=>x.days[0]===day).sort((a,b)=>b.priority-a.priority||b.scope-a.scope||a.start-b.start)){if(accepted.some(y=>!y.point&&!x.point&&x.start<y.end&&x.end>y.start)){unread.push(dayNamesLocal(day)+': '+x.title+' precisa ser realocada devido a outro compromisso.');continue}accepted.push(x)}result.push(...accepted)}
 return {items:result,unread:[...new Set(unread)]};
}
function dayNamesLocal(d){return ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'][d]}
function parseFixed(raw){return pbParseNarrative(raw).items}
function parseItems(raw){
 const t=pbNorm(raw),out=[];if(!t||/^\s*(?:nenhum|nenhuma|nada|nao)\b/.test(t))return out;
 const defs=[
  {title:'Violão',re:/\b(?:violao)\b/,dur:/\b(\d+)\s*minutos?/,fallback:30,days:[0,6]},
  {title:'Devocionário',re:/\b(?:devocionario|devocional)\b/,dur:/\b(\d+)\s*minutos?/,fallback:15,days:[0,1,2,3,4,5,6]},
  {title:'Inglês',re:/\b(?:ingles)\b/,dur:/\b(\d+)\s*minutos?/,fallback:40,frequency:3},
  {title:'Exercícios',re:/\b(?:exercicios fisicos|exercicios|academia|treino)\b/,dur:/\b(?:uma|1)\s*hora/,fallback:60,days:[1,3,5]},
  {title:'Leitura',re:/\b(?:ler um livro|ler|leitura|livro)\b/,dur:/\b(\d+)\s*minutos?/,fallback:30,days:[0,1,2,3,4,5,6]},
  {title:'Lazer',re:/\b(?:lazer|jogar|assistir)\b/,dur:/\b(?:uma|1)\s*hora/,fallback:60,days:[0,1,2,3,4,5,6]},
  {title:'Programação',re:/\b(?:programacao|programar)\b/,dur:/\b(?:duas|2)\s*horas?/,fallback:120,days:[6]}
 ];
 for(const def of defs){const m=def.re.exec(t);if(!m)continue;const local=t.slice(Math.max(0,m.index-35),Math.min(t.length,m.index+115));const dm=local.match(def.dur);let dur=dm?(Number(dm[1])||def.fallback):def.fallback;let days=def.days||[1,3,5];if(def.frequency)days=[1,3,5];out.push({title:def.title,dur,days,fixed:false})}
 return out;
}
function buildRoutineDesktop(){buildRoutine()}
function buildRoutine(){
 const wake=parseClock(answers.wake,420),sleep=parseClock(answers.sleep,1320),parsed=pbParseNarrative(answers.fixed),fixed=parsed.items,tasks=parseItems(answers.tasks),dayNames=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
 const preferred={Manhã:540,Tarde:840,Noite:1140,Madrugada:0}[answers.energy]??1080;const schedules=[];
 for(let day=0;day<7;day++){
  const blocks=fixed.filter(x=>x.days.includes(day)).map(x=>({...x}));
  const awake=blocks.find(x=>x.title==='Acordar');const bedtime=blocks.find(x=>x.title==='Dormir');
  const wakeDay=awake?awake.start:wake,sleepDay=bedtime?bedtime.start:sleep;
  const occupied=blocks.filter(x=>!x.point).map(x=>[x.start,x.end]);
  for(const task of tasks.filter(x=>x.days.includes(day))){let best=null;
   for(let t=Math.max(wakeDay+60,480);t+task.dur<=Math.min(sleepDay-45,1380);t+=15){
    if(occupied.some(([a,b])=>t<b+15&&t+task.dur>a-15))continue;
    if(blocks.some(x=>x.point&&t<=x.start+15&&t+task.dur>=x.start-15))continue;
    const score=Math.abs(t-preferred)+(t<1020?200:0);if(!best||score<best.score)best={start:t,end:t+task.dur,score};
   }
   if(best){blocks.push({title:task.title,start:best.start,end:best.end,fixed:false});occupied.push([best.start,best.end])}
   else blocks.push({title:task.title,unscheduled:true,fixed:false})
  }
  schedules.push({day:dayNames[day],items:blocks.sort((a,b)=>(a.start??9999)-(b.start??9999))});
 }
 const warnings=[...parsed.unread];if(!fixed.length)warnings.unshift('Nenhum compromisso com início, fim e dias definidos foi reconhecido no texto. Não criei horários fictícios. Revise a descrição.');
 if(answers.tasks&&!/^\s*(?:nenhum|nenhuma|nada|nao|não)/i.test(answers.tasks)&&!tasks.length)warnings.push('Para encaixar atividades extras, informe dias e duração, por exemplo: leitura 30 minutos terça e quinta.');
 const plan={answers:{...answers},schedules,warnings,createdAt:new Date().toISOString(),version:6};try{pbSafeStorage.setItem('pombuddy_routine_plan',JSON.stringify(plan));}catch(e){}
 $('pbChatProgress').textContent='Revisão';$('pbChatBody').innerHTML='';const result=document.createElement('div');result.className='pb-routine pb-final-plan';const title=document.createElement('h3');title.innerHTML='<svg class="pb-own-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3" fill="#f8e4c8"/><path d="M3 10h18M8 3v5M16 3v5M8 14h2m4 0h2m-8 3h2"/></svg> Sua rotina, organizada por dia';result.append(title);
 const intro=document.createElement('p');intro.textContent='Usei os dias e horários que consegui reconhecer no seu texto. Confira o resultado antes de salvar: não inventei compromissos para preencher a semana.';result.append(intro);
 if(warnings.length){const alert=document.createElement('div');alert.className='pb-plan-warning';const h=document.createElement('strong');h.innerHTML='<svg class="pb-own-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3 22 20H2Z" fill="#f6d69b" stroke-linejoin="round"/><path d="M12 9v5m0 3h.01"/></svg> Precisa confirmar alguns detalhes:';alert.append(h);const list=document.createElement('ul');warnings.slice(0,12).forEach(w=>{const li=document.createElement('li');li.textContent=w;list.append(li)});alert.append(list);result.append(alert)}
 schedules.forEach(d=>{const details=document.createElement('details');details.className='pb-day';details.open=d.day==='Segunda';const count=d.items.filter(x=>!x.unscheduled).length;const sum=document.createElement('summary');sum.textContent=d.day+' · '+count+' '+(count===1?'atividade':'atividades');details.append(sum);const ul=document.createElement('div');ul.className='pb-day-items';if(!d.items.length)ul.textContent='Nenhum compromisso com horário confirmado neste dia.';d.items.forEach(item=>{const row=document.createElement('div');row.className='pb-day-row';const tm=document.createElement('b');tm.textContent=item.unscheduled?'A ajustar':(item.point?fmt(item.start):fmt(item.start)+'–'+fmt(item.end));const desc=document.createElement('span');desc.textContent=item.title+(item.fixed?' · Fixo':' · Flexível');row.append(tm,desc);ul.append(row)});details.append(ul);result.append(details)});
 const note=document.createElement('p');note.textContent='Se faltar algo, volte e detalhe o dia e o intervalo de horário. O Buddy ainda usa regras locais de interpretação, não uma IA conectada.';result.append(note);$('pbChatBody').append(result);$('pbChatBody').scrollTop=0;
 const editor=document.createElement('div');editor.className='pb-routine-editor';editor.innerHTML='<label for="pbRoutineCorrection"><strong>✏️ Corrigir minha descrição da rotina</strong></label><p>Edite os horários aqui e toque em Atualizar rotina. Não precisa refazer todas as perguntas.</p>';const field=document.createElement('textarea');field.id='pbRoutineCorrection';field.rows=6;field.value=answers.fixed||'';field.style.cssText='width:100%;min-height:135px;padding:12px;border-radius:12px;border:1px solid #d9b998;font:inherit;box-sizing:border-box';editor.append(field);const update=document.createElement('button');update.type='button';update.className='pb-primary';update.textContent='🔄 Atualizar rotina';update.style.marginTop='10px';update.onclick=()=>{answers.fixed=field.value;buildRoutine()};editor.append(update);$('pbChatBody').prepend(editor);
 const foot=$('pbChatFoot');foot.innerHTML='';const redo=document.createElement('button');redo.className='pb-secondary';redo.type='button';redo.textContent='← Revisar respostas';redo.addEventListener('click',()=>{surveyIndex=3;renderQuestion()});const done=document.createElement('button');done.className='pb-primary';done.type='button';done.textContent=warnings.length?'Salvar mesmo assim':'Salvar e começar a usar';done.addEventListener('click',()=>{interview.hidden=true;flow.hidden=true;login.classList.remove('active');petStep.classList.remove('active');document.getElementById('buddyTour')?.classList.remove('show');pbSafeStorage.removeItem('pb_draft_'+buddyProfile()?.email);pbSafeStorage.setItem('pombuddy_survey_done','true');pbSafeStorage.setItem('pombuddy_intro_done','true');window.pbApplyAnswers?.(answers);if(typeof show==='function')show('home');document.getElementById('pbInterview').hidden=true;document.getElementById('pbFlow').hidden=true;});foot.append(redo,done);
}
 // O tour original é mantido; apenas ganha a saudação personalizada e abre a entrevista ao terminar.
 const originalTourSkip=window.skipBuddyTour;
 window.startBuddyTour=function(){const profile=buddyProfile();if(!profile){flow.hidden=false;return}pbSafeStorage.setItem('pombuddy_intro_done','true');$('buddyTour')?.classList.remove('show');show('home');/* Lab: questionário aberto pelo botão Montar minha rotina */};
 window.skipBuddyTour=function(){if(typeof originalTourSkip==='function')originalTourSkip();try{pbSafeStorage.setItem('pombuddy_intro_done','true')}catch(e){}/* Lab: questionário aberto pelo botão Montar minha rotina */};
 // Não abre o tour automaticamente sem perfil. Perfis já existentes seguem para a etapa pendente.
 let existing=buddyProfile();if(existing&&!existing.email){const matches=Object.entries(accounts()).filter(([email,a])=>a.name===existing.name);if(matches.length===1){existing={...existing,email:matches[0][0]};pbSafeStorage.setItem('pombuddy_profile',JSON.stringify(existing));if(typeof pbSetProfile==='function')pbSetProfile(existing)}}const hasRegisteredAccount=!!(existing&&existing.email&&accounts()[existing.email]);if(hasRegisteredAccount){flow.hidden=true;if(existing.name){const greet=document.querySelector('.welcome h1');if(greet)greet.textContent='Olá, '+existing.name+'! '+(existing.emoji||'🐾')}pbSafeStorage.setItem('pombuddy_intro_done','true');$('buddyTour')?.classList.remove('show');if(pbSafeStorage.getItem('pombuddy_survey_done')!=='true'){let savedPlan=null;try{savedPlan=JSON.parse(pbSafeStorage.getItem('pombuddy_routine_plan')||'null')}catch(e){}if(savedPlan?.schedules?.length&&!pbSafeStorage.getItem('pb_draft_'+existing.email)){pbSafeStorage.setItem('pombuddy_survey_done','true')}else{/* Lab: sem questionário obrigatório ao retornar */}}}else{flow.hidden=false;document.querySelectorAll('#onboardingLogin,#routineQuestionnaire').forEach(el=>el.classList.remove('show'))}
})();
