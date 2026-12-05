/* Desktop-only focus glance, backed by the same daily records as Histórico. */
(()=>{
 'use strict';
 const desktop=window.matchMedia('(min-width:801px)');
 const home=document.querySelector('#home.lab-home-compact');
 const target=home?.querySelector('.home-summary');
 if(!home||!target)return;
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
 const week=el('section','pc-week');
 const heading=el('div','pc-week-head');
 const title=el('h3','pc-week-title','Foco nesta semana');
 title.id='pcWeekTitle';
 week.setAttribute('aria-labelledby',title.id);
 const history=el('button','pc-week-history','Ver histórico');
 history.type='button';
 history.addEventListener('click',()=>window.show?.('analytics'));
 heading.append(title,history);
 const agenda=home.querySelector('.pb-desktop-agenda');
 const todayPanel=el('div','pc-today');
 const dateLabel=el('h2','pc-today-date');
 const todayGrid=el('div','pc-today-grid');
 const agendaDay=el('ul','pc-today-list'), routineDay=el('ul','pc-today-list');
 for(const [name,list] of [['Compromissos e afazeres',agendaDay],['Minha rotina',routineDay]]){
  const section=el('section','pc-today-section');
  section.append(el('h3','',name),list);todayGrid.append(section);
 }
 const openAgenda=el('button','lab-btn','Ver agenda completa →');
 openAgenda.type='button';
 openAgenda.onclick=()=>{
  window.show?.('agenda');
  const view=document.getElementById('pbAgViewDate');
  if(view){view.value=dateKey(new Date());view.dispatchEvent(new Event('change',{bubbles:true}));}
 };
 todayPanel.append(el('p','pc-today-label','Seu dia'),dateLabel,todayGrid,openAgenda);
 const read=(key,fallback)=>{try{return JSON.parse(window.pbSafeStorage?.getItem(key)||'null')??fallback}catch{return fallback}};
 const valid=x=>x&&Number.isFinite(x.start)&&Number.isFinite(x.end);
 const time=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 const days=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
 let todaySig='';
 function updateToday(now){
  if(agenda&&!todayPanel.isConnected)agenda.append(todayPanel);
  const date=dateKey(now), entries=read('pombuddy_agenda_v1',[]);
  const plan=read('pombuddy_routine_plan',null), overrides=read('pombuddy_agenda_adjustments_v1',{})?.[date]||{};
  const raw=Array.isArray(plan?.schedules)?plan.schedules.find(d=>d.day===days[now.getDay()])?.items:[];
  const routine=(Array.isArray(raw)?raw:[]).map((x,i)=>({...x,...overrides['r'+i]})).filter(x=>valid(x)&&!x.skipped&&!x.unscheduled);
  const appointments=(Array.isArray(entries)?entries:[]).filter(x=>valid(x)&&x.date===date);
  const sig=JSON.stringify([date,appointments,routine]);
  if(sig===todaySig)return;
  todaySig=sig;
  dateLabel.textContent=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(now);
  function render(list,rows,isRoutine,empty){
   list.replaceChildren(...(rows.length?rows.sort((a,b)=>a.start-b.start).map(row=>{
    const item=el('li','pc-today-row');
    const kind=isRoutine?'Rotina':row.type==='tarefa'?'Afazer':'Compromisso';
    item.dataset.kind=kind;
    const title=el('strong','',row.title||row.name||'Atividade');
    const when=time(row.start)+(row.end===row.start?'':' – '+time(row.end));
    item.append(title,el('small','',when+' · '+kind+(row.done?' · Concluído':'')));
    return item;
   }):[el('li','pc-today-empty',empty)]));
  }
  render(agendaDay,appointments,false,'Nada na agenda para hoje.');
  render(routineDay,routine,true,'Nenhum horário da rotina salvo para hoje.');
 }
 const total=el('p','pc-week-total');
 const chart=el('ol','pc-week-chart');
 week.append(heading,total,chart);
 const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const dayNames=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado','Domingo'];
 const short=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
 const duration=(seconds)=>{
  if(seconds===0)return '0 min';
  if(seconds<60)return seconds+' s';
  const mins=Math.floor(seconds/60);
  return mins>=60?Math.floor(mins/60)+' h '+mins%60+' min':mins+' min';
 };
 let signature='';
 function update(){
  if(!desktop.matches){week.remove();todayPanel.remove();signature='';todaySig='';return;}
  if(!week.isConnected)target.append(week);
  if(!home.classList.contains('active'))return;
  const now=new Date(),monday=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  updateToday(now);
  monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
  const daily=typeof pbStats==='undefined'?{}:(pbStats?.daily||{});
  const values=dayNames.map((_,i)=>{
   const date=new Date(monday);date.setDate(date.getDate()+i);
   const key=dateKey(date),seconds=Number(daily[key]?.seconds);
   return {key,seconds:Number.isFinite(seconds)?Math.max(0,Math.floor(seconds)):0};
  });
  const today=dateKey(now),sig=today+'|'+values.map(x=>x.seconds).join(',');
  if(sig===signature)return;
  signature=sig;
  const maximum=Math.max(...values.map(x=>x.seconds),1);
  const sum=values.reduce((n,x)=>n+x.seconds,0);
  total.textContent=sum?duration(sum)+' registrados de segunda a domingo.':'Nenhum foco registrado nesta semana.';
  chart.replaceChildren(...values.map(({key,seconds},i)=>{
   const column=el('li','pc-week-day');
   column.title=dayNames[i]+': '+duration(seconds);
   if(key===today)column.dataset.today='true';
   if(seconds>0)column.dataset.filled='true';
   const well=el('span','pc-week-track');
   well.setAttribute('aria-hidden','true');
   const bar=el('span','pc-week-bar');
   bar.style.setProperty('--pc-week-fill',Math.round(seconds/maximum*100)+'%');
   well.append(bar);
   const label=el('span','pc-week-label',short[i]);
   label.setAttribute('aria-hidden','true');
   column.append(well,label,el('span','pc-week-sr',column.title));
   return column;
  }));
 }
 desktop.addEventListener('change',update);
 new MutationObserver(update).observe(home,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pageshow',update);
 window.addEventListener('storage',update);
 setInterval(()=>{if(desktop.matches&&home.classList.contains('active'))update();},3600);
 update();
})();
