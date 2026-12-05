(function(){
const $=id=>document.getElementById(id), store=window.pbSafeStorage||window.localStorage;
const days=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const clock=n=>{n=Number(n);return Number.isFinite(n)?String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'):'—'};
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;return n};
function read(k,f){try{return JSON.parse(store.getItem(k))||f}catch(e){return f}}
function render(){let plan=read('pombuddy_routine_plan',null),entries=read('pombuddy_agenda_v1',[]),root=$('pbRtDays');if(!root)return;root.replaceChildren();$('pbRtStatus').textContent=plan?.schedules?.length?'Esta é a rotina salva no questionário. Os compromissos da agenda aparecem no dia correspondente.':'Ainda não há uma rotina semanal salva. Conclua o questionário do Buddy para criar uma.';
let today=new Date();for(let i=0;i<7;i++){let day=days[i],section=el('section',null,'pb-rt-day');section.append(el('h3',day));let slots=plan?.schedules?.find(x=>x.day===day)?.items||[];let date=new Date(today);date.setDate(today.getDate()+((i-today.getDay()+7)%7));let dateStr=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');let agenda=Array.isArray(entries)?entries.filter(x=>x.date===dateStr):[];const overrides=read('pombuddy_agenda_adjustments_v1',{})[dateStr]||{};slots=slots.map((x,j)=>overrides['r'+j]?{...x,...overrides['r'+j]}:x).filter(x=>!x.skipped);let all=[...slots.filter(x=>!x.unscheduled&&Number.isFinite(x.start)&&Number.isFinite(x.end)).map(x=>({...x,source:'rotina'})),...agenda.map(x=>({...x,source:'agenda'}))].sort((a,b)=>a.start-b.start);if(!all.length)section.append(el('p','Nenhuma atividade salva para este dia.','pb-rt-empty'));for(let x of all){let line=el('div',null,'pb-rt-line');line.append(el('span',(x.start===x.end?clock(x.start):clock(x.start)+'–'+clock(x.end)),'pb-rt-time'));line.append(el('span',(x.title||x.name||'Atividade')+(x.source==='agenda'?' · Agenda':' · Rotina'),x.source==='agenda'?'pb-rt-agenda':'pb-rt-fixed'));section.append(line)}root.append(section)}}
$('pbRtOpen')?.addEventListener('click',()=>{if(typeof show==='function')show('pbRoutineScreen');render()});
$('pbRtRefresh')?.addEventListener('click',render);
$('pbRtAgenda')?.addEventListener('click',()=>{if(typeof show==='function')show('agenda')});
window.addEventListener('storage',render);
document.addEventListener('click',e=>{if(e.target.closest('[data-screen="pbRoutineScreen"]'))setTimeout(render,0)});
window.pbRenderSavedRoutine=render;
})();