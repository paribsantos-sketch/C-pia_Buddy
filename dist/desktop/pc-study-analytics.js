/* Desktop-only study summary. Reads the existing checklist and saved focus. */
(() => {
 'use strict';
 const screen = document.querySelector('#studies.lab-studies');
 const grid = screen?.querySelector('.pb-study-grid');
 const rail = grid?.querySelector('.lab-study-secondary');
 const checklist = document.getElementById('labStudyChecklist');
 const carousel = document.getElementById('lessonCarousel');
 if (!grid || !rail || !checklist || !carousel) return;
 const desktop = matchMedia('(min-width:801px)');
 const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
 };
 const button = (label, action) => {
  const node = make('button', 'lab-btn', label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
 };
 const agenda = make('section', 'pc-study-card');
 const counts = make('dl', 'pc-study-counts');
 const counter = label => {
  const item = make('div');
  const value = make('dd', '', '0');
  item.append(make('dt', '', label), value);
  counts.append(item);
  return value;
 };
 const tasks = counter('Tarefas concluídas');
 const subjects = counter('Matérias na biblioteca');
 const next = make('p', 'pc-study-next');
 const openChecklist = button('Abrir checklist', () => {
  checklist.open = true;
  checklist.querySelector('summary')?.focus();
 });
 const nextTitle = make('h2', '', 'Organize sua próxima sessão');
 nextTitle.id = 'pcStudyNextTitle';
 agenda.setAttribute('aria-labelledby', nextTitle.id);
 agenda.append(nextTitle, counts, next, openChecklist);

 const focus = make('section', 'pc-study-card pc-study-focus');
 const title = make('h2', '', 'Seu foco em Estudos');
 title.id = 'pcStudyFocusTitle';
 focus.setAttribute('aria-labelledby', title.id);
 const description = make('p');
 const header = make('div', 'pc-study-focus-head');
 const summary = make('div');
 summary.append(title, description);
 header.append(summary, button('Ver minhas análises', () => window.show?.('analytics')));
 const list = make('ol', 'pc-study-week');
 focus.append(header, list);
 const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
 const fullLabels = new Intl.DateTimeFormat('pt-BR', {weekday:'long'});
 const dateKey = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
 const format = seconds => seconds >= 3600 ? Math.floor(seconds/3600)+' h '+Math.floor(seconds%3600/60)+' min'
  : seconds >= 60 ? Math.floor(seconds/60)+' min' : seconds ? seconds+' s' : '0 min';
 let last = '';
 function refresh(){
  if (!desktop.matches || !screen.classList.contains('active')) return;
  const boxes = [...checklist.querySelectorAll('.lab-study-checklist-list input[type=checkbox]')];
  tasks.textContent = boxes.filter(box => box.checked).length + '/' + boxes.length;
  subjects.textContent = String(carousel.querySelectorAll('.lesson-tile').length);
  const pending = boxes.find(box => !box.checked);
  const label = pending?.closest('label')?.querySelector('span')?.textContent?.trim();
  next.textContent = label ? 'Próxima tarefa: ' + label : boxes.length ? 'Tudo certo no seu checklist.' : 'Adicione uma tarefa ao seu checklist.';
  const now = new Date(), monday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
  const daily = typeof pbStats !== 'undefined' ? pbStats?.daily : null;
  const days = labels.map((label,i)=>{
   const date = new Date(monday); date.setDate(date.getDate()+i);
   const key = dateKey(date);
   const count = Object.entries(daily?.[key]?.byMode || {}).reduce((sum,[mode,seconds]) =>
    /^(?:estudar|estudo|estudos)$/i.test(mode) && Number.isFinite(Number(seconds)) ? sum + Math.max(0,Math.floor(Number(seconds))) : sum, 0);
   return {date,key,label,count};
  });
  const today = dateKey(now), signature = [today,...days.map(day=>day.count)].join('/');
  if (signature === last) return;
  last = signature;
  const total = days.reduce((sum,day)=>sum+day.count,0);
  const max = Math.max(1,...days.map(day=>day.count));
  description.textContent = total ? format(total) + ' registrados no modo Estudo nesta semana.' : 'O tempo do Pomodoro no modo Estudo vai aparecer aqui.';
  list.replaceChildren(...days.map(({date,key,label,count})=>{
   const item = make('li','pc-study-day');
   if (key === today) item.setAttribute('aria-current','date');
   const name = make('span','',label);
   name.setAttribute('aria-label',fullLabels.format(date));
   const bar = make('span');
   bar.setAttribute('aria-hidden','true');
   bar.style.setProperty('--pc-study-fill',count ? Math.max(3,Math.round(100*count/max))+'%' : '0%');
   bar.append(make('i'));
   item.append(name,bar,make('span','',format(count)));
   return item;
  }));
 }
 function mount(){
  if (desktop.matches){ rail.append(agenda); grid.append(focus); refresh(); }
  else { agenda.remove(); focus.remove(); }
 }
 desktop.addEventListener('change',mount);
 const observer = new MutationObserver(refresh);
 observer.observe(screen,{attributes:true,attributeFilter:['class']});
 observer.observe(checklist,{childList:true,subtree:true});
 observer.observe(carousel,{childList:true,subtree:true});
 checklist.addEventListener('change',refresh);
 setInterval(() => { if (desktop.matches && screen.classList.contains('active')) refresh(); }, 4000);
 mount();
})();

