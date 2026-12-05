(() => {
 'use strict';
 const byId = id => document.getElementById(id);
 const weekly = byId('pbRoutineScreen');
 const days = byId('pbRtDays');
 const status = byId('pbRtStatus');
 const dayView = byId('pbAgRoutine');
 const planPanel = dayView?.parentElement;
 const openWeekly = byId('pbRtOpen');
 const sourceDate = byId('pbAgViewDate');
 if (!weekly || !days || !status || !planPanel || !openWeekly || !sourceDate) return;
 const desktop = matchMedia('(min-width:801px)');
 const mk = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
 };
 const press = (label, action, cls) => {
  const node = mk('button', label, cls);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
 };
 const routineAction = () => window.pbLabOpenRoutine?.();
 const calendar = mk('img', '', 'pc-wave-plan-empty-icon');
 calendar.src = './agenda.png';
 calendar.alt = '';
 planPanel.classList.add('pc-wave-plan-panel');
 const visible = mk('div', '', 'pc-wave-plan pc-wave-desktop');
 const hero = mk('div', '', 'pc-wave-plan-hero');
 const heroCopy = mk('div');
 heroCopy.append(mk('h2', 'Planejamento do seu dia'), mk('p', 'Organize seus compromissos e confira como eles se encaixam na rotina.'));
 const art = mk('img', '', 'pc-wave-plan-pet');
 art.alt = '';
 hero.append(heroCopy, art);
 const grid = mk('div', '', 'pc-wave-plan-grid');
 const overview = mk('div', '', 'pc-wave-plan-message');
 const overviewTitle = mk('h3');
 const overviewText = mk('p');
 overview.append(calendar, overviewTitle, overviewText);
 const countCard = mk('div', '', 'pc-wave-plan-counts');
 countCard.append(mk('h3', 'Resumo dos próximos 7 dias'));
 const rows = mk('dl');
 const counters = ['Rotina', 'Agenda', 'Total'].map(label => {
  const row = mk('div');
  const value = mk('dd', '0');
  row.append(mk('dt', label), value);
  rows.append(row);
  return value;
 });
 countCard.append(rows);
 grid.append(overview, countCard);
 const action = press('Criar minha rotina', () => planPanel.dataset.pcRoutine === 'saved' ? openWeekly.click() : routineAction(), 'pc-wave-plan-primary');
 const chooser = mk('label', 'Ver planejamento do dia', 'pc-wave-plan-date');
 const date = mk('input');
 date.type = 'date';
 date.addEventListener('change', () => {
  if (!date.value || date.value === sourceDate.value) return;
  sourceDate.value = date.value;
  sourceDate.dispatchEvent(new Event('change', { bubbles: true }));
 });
 sourceDate.addEventListener('change', () => { date.value = sourceDate.value; });
 chooser.append(date);
 visible.append(hero, grid, action, chooser);
 planPanel.prepend(visible);

 const listHeading = weekly.querySelector('.title h1');
 const listDesktopHeading = mk('span', 'Minha rotina semanal', 'pc-wave-desktop');
 if (listHeading) {
  const original = mk('span', listHeading.textContent, 'pc-wave-mobile');
  listHeading.replaceChildren(original, listDesktopHeading);
 }
 const weeklyTitle = weekly.querySelector('.title');
 const artWeekly = mk('img', '', 'pc-wave-plan-pet pc-wave-desktop');
 artWeekly.alt = '';
 weeklyTitle?.append(artWeekly);
 const banner = mk('section', '', 'pc-wave-rt-empty pc-wave-desktop');
 banner.append(
  mk('h2', 'Minha rotina ainda não foi criada'),
  mk('p', 'Monte uma rotina para ver seus horários de estudo, trabalho e descanso ao lado dos compromissos da agenda.'),
  press('Criar minha rotina', routineAction, 'pc-wave-plan-primary')
 );
 days.before(banner);
 const weekOrder = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
 const formatted = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });

 const refreshArt = () => {
  let pet = 'Capivara';
  try { pet = JSON.parse(window.pbSafeStorage?.getItem('pombuddy_profile') || 'null')?.pet || pet; } catch {}
  const src = window.pbDecor?.(pet, 'reading') || 'home-cap-reading.png';
  for (const im of [art, artWeekly]) if (im.getAttribute('src') !== src) im.src = src;
 };
 const saved = () => {
  try {
   const model = JSON.parse(window.pbSafeStorage?.getItem('pombuddy_routine_plan') || 'null');
   return Array.isArray(model?.schedules) && model.schedules.length > 0;
  } catch { return false; }
 };
 function sync() {
  const has = saved();
  const flag = has ? 'saved' : 'empty';
  planPanel.dataset.pcRoutine = flag;
  weekly.dataset.pcRoutine = flag;
  date.value = sourceDate.value;
  action.textContent = has ? 'Abrir minha rotina' : 'Criar minha rotina';
  overviewTitle.textContent = has ? 'Sua semana está organizada' : 'Monte sua rotina para ver a semana aqui';
  overviewText.textContent = has ? 'Veja os horários salvos e os compromissos da agenda lado a lado.' : 'Responda ao questionário da Buddy para montar seus horários.';
  refreshArt();
  counters[0].textContent = days.querySelectorAll('.pb-rt-line > .pb-rt-fixed').length;
  counters[1].textContent = days.querySelectorAll('.pb-rt-line > .pb-rt-agenda').length;
  counters[2].textContent = Number(counters[0].textContent) + Number(counters[1].textContent);

  const today = new Date();
  const cards = [...days.children].map(card => {
   const heading = card.querySelector('h3');
   const dayNumber = weekOrder.indexOf(heading?.textContent);
   if (dayNumber < 0) return null;
   const offset = (dayNumber - today.getDay() + 7) % 7;
   if (!card.querySelector('.pc-wave-rt-date')) heading.after(mk('small', '', 'pc-wave-rt-date pc-wave-desktop'));
   const d = new Date(today);
   d.setDate(d.getDate() + offset);
   card.querySelector('.pc-wave-rt-date').textContent = offset === 0 ? 'Hoje, ' + formatted.format(d) : formatted.format(d);
   for (const line of card.querySelectorAll('.pb-rt-line')) {
    if (line.querySelector('.pc-wave-rt-entry')) continue;
    const old = line.querySelector(':scope > :is(.pb-rt-fixed, .pb-rt-agenda)');
    if (!old) continue;
    const agenda = old.classList.contains('pb-rt-agenda');
    const badge = agenda ? 'Agenda' : 'Rotina';
    const suffix = ' · ' + badge;
    const original = old.textContent;
    old.classList.add('pc-wave-mobile');
    const entry = mk('div', '', 'pc-wave-rt-entry pc-wave-desktop');
    entry.dataset.source = agenda ? 'agenda' : 'routine';
    entry.append(
     mk('span', original.endsWith(suffix) ? original.slice(0, -suffix.length) : original, 'pc-wave-rt-name'),
     mk('small', badge, 'pc-wave-rt-badge')
    );
    line.append(entry);
   }
   return { card, dayNumber, offset };
  }).filter(Boolean);
  // Desktop shows true chronological dates; restore the existing Sunday-first order on mobile.
  const ordered = cards.sort(desktop.matches ? (a, b) => a.offset - b.offset : (a, b) => a.dayNumber - b.dayNumber).map(x => x.card);
  if (ordered.some((card, index) => days.children[index] !== card)) {
   weekObserver.disconnect();
   days.append(...ordered);
   weekObserver.observe(days, { childList: true });
  }
 }
 const weekObserver = new MutationObserver(sync);
 weekObserver.observe(days, { childList: true });
 const planObserver = new MutationObserver(() => {
  if (desktop.matches && !planPanel.hidden) { window.pbRenderSavedRoutine?.(); sync(); }
 });
 planObserver.observe(planPanel, { attributes: true, attributeFilter: ['hidden'] });
 const activeObserver = new MutationObserver(() => {
  if (desktop.matches && weekly.classList.contains('active')) { window.pbRenderSavedRoutine?.(); sync(); }
 });
 activeObserver.observe(weekly, { attributes: true, attributeFilter: ['class'] });
 desktop.addEventListener('change', () => {
  if (desktop.matches) window.pbRenderSavedRoutine?.();
  sync();
 });
 if (desktop.matches) window.pbRenderSavedRoutine?.();
 sync();
})();
