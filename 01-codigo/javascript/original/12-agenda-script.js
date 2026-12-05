
(function(){'use strict';
const $=id=>document.getElementById(id), storage=window.pbSafeStorage||window.localStorage, KEY='pombuddy_agenda_v1', PLAN='pombuddy_routine_plan';
const read=(key,fallback)=>{try{return JSON.parse(storage.getItem(key))||fallback}catch(e){return fallback}};
let entries=read(KEY,[]);if(!Array.isArray(entries))entries=[];
let editId=null, pending=null;
const iso=(d)=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
const today=iso(new Date());$('pbAgDate').value=today;$('pbAgViewDate').value=today;
const minute=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+m};
const clock=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
const weekday=d=>new Date(d+'T12:00:00').getDay();
const save=()=>{try{storage.setItem(KEY,JSON.stringify(entries))}catch(e){notice('Não foi possível salvar neste navegador.','warn')}};
const node=(tag,txt,cls)=>{const x=document.createElement(tag);if(txt!=null)x.textContent=txt;if(cls)x.className=cls;return x};
const notice=(s)=>{$('pbAgNotice').textContent=s};
const plan=()=>read(PLAN,null);
function slotsFor(date){const p=plan();if(!p||!Array.isArray(p.schedules))return [];const days=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];const day=p.schedules.find(x=>x.day===days[weekday(date)]);const overrides=read('pombuddy_agenda_adjustments_v1',{})[date]||{};return day&&Array.isArray(day.items)?day.items.filter(x=>!x.unscheduled&&Number.isFinite(x.start)&&Number.isFinite(x.end)).map((x,i)=>{const id='r'+i;return {...x,id,...(overrides[id]||{})}}).filter(x=>!x.skipped):[]}
function conflicts(entry,ignoreId){return entries.filter(x=>x.date===entry.date&&x.id!==ignoreId&&x.id!==entry.id&&x.start<entry.end&&entry.start<x.end)}
function render(){const date=$('pbAgViewDate').value||today,container=$('pbAgItems');container.replaceChildren();const list=entries.filter(x=>x.date===date).sort((a,b)=>a.start-b.start);if(!list.length)container.append(node('p','Nenhum compromisso neste dia.','pb-ag-empty'));
for(const item of list){const row=node('div',null,'pb-ag-item'+(item.done?' is-done':'')),main=node('div');main.append(node('strong',clock(item.start)+'–'+clock(item.end)+' · '+item.title),node('div',item.type==='tarefa'?'Afazer flexível':'Compromisso fixo','pb-ag-muted'));const actions=node('div',null,'pb-ag-actions');for(const [label,fn] of [['✓',()=>{item.done=!item.done;save();render()}],['Editar',()=>edit(item)],['Excluir',()=>{if(confirm('Excluir este item da agenda?')){entries=entries.filter(x=>x.id!==item.id);save();render()}}]]){const b=node('button',label);b.type='button';b.addEventListener('click',fn);actions.append(b)}row.append(main,actions);container.append(row)}renderPlan(date)}
function edit(item){editId=item.id;$('pbAgTitle').value=item.title;$('pbAgDate').value=item.date;$('pbAgStart').value=clock(item.start);$('pbAgEnd').value=clock(item.end);$('pbAgType').value=item.type;$('pbAgCancel').hidden=false;$('pbAgTitle').focus()}
function reset(){editId=null;$('pbAgendaForm').reset();$('pbAgDate').value=$('pbAgViewDate').value||today;$('pbAgCancel').hidden=true}
$('pbAgCancel').addEventListener('click',reset);
$('pbAgViewDate').addEventListener('change',render);
$('pbAgendaForm').addEventListener('submit',e=>{e.preventDefault();const title=$('pbAgTitle').value.trim(),date=$('pbAgDate').value,start=minute($('pbAgStart').value),end=minute($('pbAgEnd').value),type=$('pbAgType').value;if(!title||!date||!Number.isFinite(start)||!Number.isFinite(end)||end<=start){notice('Confira o título e os horários: o término precisa ser depois do início.');return}const item={id:editId||'ag'+Date.now()+Math.random().toString(36).slice(2,7),title,date,start,end,type,done:editId?(entries.find(x=>x.id===editId)?.done||false):false};entries=entries.filter(x=>x.id!==editId);entries.push(item);save();$('pbAgViewDate').value=date;reset();render();notice('Compromisso salvo neste navegador.');});
function available(date,duration,preferred,exclude){const blocks=slotsFor(date),occupied=[...blocks.filter(x=>x.id!==exclude&&x.title!=='Acordar'&&x.title!=='Dormir'),...entries.filter(x=>x.date===date&&!x.done)].map(x=>[x.start,x.end]);const wakeBlock=blocks.find(x=>x.title==='Acordar'),sleepBlock=blocks.find(x=>x.title==='Dormir');const p=plan();const wake=minute(p?.answers?.wake||'07:00'),sleep=minute(p?.answers?.sleep||'22:00');let low=wakeBlock?.start??(Number.isFinite(wake)?wake:420),high=sleepBlock?.start??(Number.isFinite(sleep)?sleep:1320);low=Math.max(0,low+30);high=Math.min(1440,high-15);if(high<=low)return [];const candidates=[];for(let t=low;t+duration<=high;t+=15){if(!occupied.some(([a,b])=>t<b+10&&t+duration>a-10))candidates.push(t)}candidates.sort((a,b)=>Math.abs(a-preferred)-Math.abs(b-preferred));return candidates.slice(0,3)}
function renderPlan(date){
 const status=$('pbAgPlanStatus'),sugs=$('pbAgSuggestions'),routine=$('pbAgRoutine');sugs.replaceChildren();routine.replaceChildren();
 const blocks=slotsFor(date),todayEntries=entries.filter(x=>x.date===date&&!x.done);
 if(!plan()){status.textContent='Salve primeiro sua rotina no questionário para que o Buddy consiga adaptá-la.';return}
 status.textContent='Compromissos da agenda têm prioridade. O Buddy propõe mudanças na rotina somente para a data selecionada, com sua confirmação.';
 const overlaps=(a,b)=>a.start<b.end&&b.start<a.end;
 const excluded=new Set();let found=false;
 for(const task of blocks){
  const hits=todayEntries.filter(e=>overlaps(e,task));if(!hits.length)continue;
  found=true;excluded.add(task.id);
  const card=node('div',null,'pb-ag-alert');card.append(node('strong','🐾 Buddy: reorganizar '+task.title));
  card.append(node('p',`A agenda tem prioridade: “${hits.map(h=>h.title).join(', ')}” coincide com “${task.title}” (${clock(task.start)}–${clock(task.end)}).`));
  if(task.title==='Acordar'||task.title==='Dormir'){
   card.append(node('p','Esse horário é essencial para o sono. Confirme manualmente qualquer mudança.'));sugs.append(card);continue;
  }
  const duration=task.end-task.start;
  // Recalculate availability excluding every conflicting routine block. Never place a task over another agenda item.
  const otherBlocks=blocks.filter(x=>x.id!==task.id&&!excluded.has(x.id)&&x.end>x.start);
  const occupied=[...otherBlocks,...todayEntries];
  const wake=blocks.find(x=>x.title==='Acordar')?.start??420;
  const sleep=blocks.find(x=>x.title==='Dormir')?.start??1380;
  const low=Math.max(0,wake+30),high=Math.min(1440,sleep-15);
  const options=[];
  if(duration>0&&duration<=360){
   for(let t=low;t+duration<=high;t+=15){
    if(occupied.every(x=>t>=x.end+10||t+duration<=x.start-10))options.push(t);
   }
   options.sort((x,y)=>Math.abs(x-task.start)-Math.abs(y-task.start));
  }
  function apply(change,description){
   const all=read('pombuddy_agenda_adjustments_v1',{});all[date]??={};all[date][task.id]=change;
   try{storage.setItem('pombuddy_agenda_adjustments_v1',JSON.stringify(all));notice(description);render();window.pbRenderSavedRoutine?.()}catch(e){notice('Não foi possível salvar a mudança.')} 
  }
  const choice=node('div',null,'pb-ag-choice');
  for(const t of options.slice(0,3)){
   const btn=node('button',`✓ Transferir ${task.title} para ${clock(t)}–${clock(t+duration)}`);
   btn.type='button';btn.onclick=()=>apply({start:t,end:t+duration},'Rotina adaptada apenas em '+date+'.');choice.append(btn)
  }
  if(options.length)card.append(node('p','O Buddy encontrou horários livres para transferir a atividade inteira:'),choice);
  else card.append(node('p','Não há espaço livre para transferir toda essa atividade neste dia. O compromisso da agenda permanece prioritário. Você pode liberar o horário ocupado e reagendar a atividade, ou marcar a parte afetada como não realizada.'));
  const skip=node('button','✓ Priorizar a agenda e retirar esta atividade somente deste dia');skip.type='button';skip.className='pb-ag-skip';
  skip.onclick=()=>{if(confirm('Retirar “'+task.title+'” somente da rotina de '+date+'? A rotina semanal original será preservada.'))apply({skipped:true},'Compromisso priorizado. Atividade retirada somente deste dia.')};card.append(skip);
  sugs.append(card)
 }
 if(!found)sugs.append(node('div','🐾 Buddy: nenhum conflito encontrado. Sua rotina deste dia continua como planejada.','pb-ag-alert pb-ag-success'));
 const day=node('details',null,'pb-ag-day');day.open=true;day.append(node('summary','Ver rotina deste dia + compromissos'));
 const combined=[...blocks.filter(x=>!x.skipped).map(x=>({...x,source:'rotina'})),...todayEntries.map(x=>({...x,source:'agenda'}))].sort((a,b)=>a.start-b.start);
 for(const b of combined){const row=node('div',null,'pb-ag-row');const point=b.start===b.end;row.append(node('b',point?clock(b.start):clock(b.start)+'–'+clock(b.end)),node('span',b.title+' · '+(b.source==='agenda'?'📅 Agenda prioritária':b.fixed?'Rotina fixa':'Rotina flexível')));day.append(row)}
 if(!combined.length)day.append(node('p','Nenhuma atividade prevista.','pb-ag-empty'));routine.append(day)
}
window.pbAgendaRefresh=render;render();
})();
