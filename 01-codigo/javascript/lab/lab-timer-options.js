/* Session options float above the existing PomBuddy scene; no timer is replaced. */
(() => {
'use strict';
const q = (selector, root = document) => root.querySelector(selector);
const make = (tag, cls, text) => {
 const node = document.createElement(tag);
 if (cls) node.className = cls;
 if (text) node.textContent = text;
 return node;
};
const control = (cls, text) => {
 const node = make('button', cls, text);
 node.type = 'button';
 return node;
};
const gearIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M10 3h4l.5 2.4 1.2.7 2.3-.8 2 3.4-1.8 1.6v1.4l1.8 1.6-2 3.4-2.3-.8-1.2.7L14 19h-4l-.5-2.4-1.2-.7-2.3.8-2-3.4 1.8-1.6v-1.4L4 8.7l2-3.4 2.3.8 1.2-.7L10 3Z" transform="translate(0 1)"/></svg>';
const labels = {
 leitura: ['Duração da leitura', 'Mais opções de leitura'],
 estudar: ['Configurar estudo', 'Mais opções de estudo'],
 trabalhar: ['Configurar trabalho', 'Mais opções de trabalho'],
 jogos: ['Lembretes de pausa', 'Som e outras opções']
};
const running = new Set();
for (const id of ['pomodoro', 'games']) {
 const room = q('#' + id + ' .pb-room');
 const legacyPanel = room && q('.pb-room-panel', room);
 const gear = room && q('.pb-room-top .v8-gear', room);
 const ring = room && q('.pb-ring', room);
 if (!legacyPanel || !gear || !ring || typeof HTMLDialogElement === 'undefined' || !('showModal' in HTMLDialogElement.prototype)) continue;
 const original = make('div', 'pb-room-panel lab-timer-options-legacy');
 original.append(...legacyPanel.childNodes);
 legacyPanel.remove();
 const isGame = id === 'games';
 const intervals = q('#pomIntervals', original);
 const builtIn = intervals ? [...intervals.querySelectorAll('button.mode')] : [];
 const dialog = make('dialog', 'lab-timer-options');
 dialog.id = 'lab-timer-options-' + id;
 dialog.setAttribute('aria-labelledby', dialog.id + '-title');
 gear.innerHTML = gearIcon;
 gear.setAttribute('aria-label', 'Configurar sessão');
 gear.setAttribute('aria-haspopup', 'dialog');
 gear.setAttribute('aria-controls', dialog.id);
 gear.setAttribute('aria-expanded', 'false');
 ring.setAttribute('aria-haspopup', 'dialog');
 ring.setAttribute('aria-controls', dialog.id);
 const head = make('header', 'lab-timer-options-head');
 const title = make('h2', '');
 title.id = dialog.id + '-title';
 const cross = control('lab-timer-options-close', '×');
 cross.setAttribute('aria-label', 'Fechar configurações');
 head.append(title, cross);
 const content = make('div', 'lab-timer-options-body');
 const choices = make('div', 'lab-timer-options-choices');
 choices.setAttribute('role', 'group');
 choices.setAttribute('aria-label', 'Duração');
 const details = make('details', 'lab-timer-options-more');
 const summary = make('summary');
 const footer = make('div', 'lab-timer-options-footer');
 const apply = control('lab-timer-options-apply', 'Concluir');
 footer.append(apply);
 const reminders = isGame ? q('.pb-break-config', original)?.closest('.card') : null;
 // Move live controls instead of cloning them: IDs, existing listeners, playback,
 // persisted preferences and game reminder logic stay attached to the same nodes.
 details.append(summary, original);
 if (reminders) {
  const gameReset = q('.formrow', reminders);
  if (gameReset) gameReset.hidden = true;
  const gameHeading = q('h2', reminders);
  if (gameHeading) gameHeading.hidden = true;
  content.append(reminders);
 }
 if (!isGame) {
  content.append(choices);
 }
 content.append(details);
 dialog.append(head, content, footer);
 document.body.append(dialog);
 const extras = new Map();
 if (intervals && builtIn.length >= 4) {
  for (const mins of [30, 60]) {
   const b = control('mode lab-timer-options-reading-source', mins + ' min');
   b.dataset.sec = String(mins * 60);
   b.hidden = true;
   intervals.append(b);
   extras.set(mins, b);
  }
  intervals.hidden = true;
 }

 let draft = null;
 let buttons = [];
 let opener = gear;
 function close(restore = true) {
  if (!dialog.open) return;
  dialog.close();
  gear.setAttribute('aria-expanded', 'false');
  ring.setAttribute('aria-expanded', 'false');
  if (restore && room.closest('.screen.active')) opener.focus({preventScroll: true});
 }
 function setDraft(source) {
  draft = source;
  for (const [b, entry] of buttons) b.setAttribute('aria-pressed', String(entry === draft));
 }
 function currentChoice(kind) {
  const selected = q('.mode.selected', intervals);
  const unique = (items) => items.filter(Boolean).filter((x, i, list) => list.indexOf(x) === i);
  if (kind === 'leitura') {
   const result = [builtIn[0], extras.get(30), extras.get(60)];
   // Keep all previously working settings discoverable if a selected preset,
   // including a Buddy custom duration, falls outside the three reading goals.
   return unique([...result, selected]);
  }
  return unique([...builtIn, selected]);
 }
 const readingMore = make('div', 'lab-timer-options-reading-more');
 if (intervals) original.prepend(readingMore);
 function fill(kind) {
  if (!intervals) return;
  const entries = currentChoice(kind);
  const selected = q('.mode.selected', intervals);
  choices.replaceChildren();
  readingMore.replaceChildren();
  buttons = [];
  for (const source of entries) {
   const b = control('lab-timer-options-choice', source.textContent.trim());
   b.onclick = () => setDraft(source);
   choices.append(b);
   buttons.push([b, source]);
  }
  if (kind === 'leitura') {
   const optional = [builtIn[1], builtIn[2], builtIn[3]].filter(x => x && !entries.includes(x));
   if (optional.length) {
    readingMore.append(make('p', '', 'Outros tempos e pausas'));
    const group = make('div', 'lab-timer-options-choices');
    optional.forEach(source => {
     const b = control('lab-timer-options-choice', source.textContent.trim());
     b.onclick = () => setDraft(source);
     group.append(b);
     buttons.push([b, source]);
    });
    readingMore.append(group);
   }
  }
  readingMore.hidden = !readingMore.childElementCount;
  setDraft(selected || entries[0] || null);
 }
 function open(from) {
  if (dialog.open) return;
  if (typeof dialog.showModal !== 'function') return;
  const key = isGame ? 'jogos' : (typeof pomKind === 'string' ? pomKind : 'estudar');
  const [heading, additional] = labels[key] || labels.estudar;
  opener = from;
  title.textContent = heading;
  summary.textContent = additional;
  details.open = false;
  content.scrollTop = 0;
  fill(key);
  gear.setAttribute('aria-expanded', 'true');
  ring.setAttribute('aria-expanded', 'true');
  dialog.showModal();
  cross.focus({preventScroll: true});
 }
 gear.onclick = () => open(gear);
 ring.onclick = () => open(ring);
 ring.onkeydown = (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
   e.preventDefault();
   open(ring);
  }
 };
 apply.onclick = () => {
  if (draft && !draft.classList.contains('selected')) window.setPomInterval(draft);
  close();
 };
 cross.onclick = () => close();
 dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  close();
 });
 let backdropDown = false;
 dialog.addEventListener('pointerdown', (e) => {
  backdropDown = e.target === dialog;
 });
 dialog.addEventListener('click', (e) => {
  if (e.target === dialog && backdropDown) close();
  backdropDown = false;
 });
 q('#floatToggle', original)?.addEventListener('click', () => close());
 running.add(close);
}
if (running.size) {
 const previousShow = window.show;
 window.show = function(...args) {
  running.forEach(close => close(false));
  return previousShow.apply(this, args);
 };
}
})();
