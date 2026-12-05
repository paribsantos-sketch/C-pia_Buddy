/* Desktop game sidebar: shortcuts to existing controls, not new reminder state. */
(() => {
 'use strict';
 const games = document.getElementById('games');
 const columns = games?.querySelector(':scope > .columns');
 const shortcuts = columns?.querySelector('.pb-shortcut-list');
 if (!columns || !shortcuts || columns.querySelector('.pc-game-shortcuts')) return;
 const desktop = matchMedia('(min-width:801px)');
 const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
 };
 const relax = [...columns.children].find(card=>card.querySelector('h2')?.textContent.trim()==='Hora de relaxar');
 relax?.classList.add('pc-game-relax');
 const side = make('section','pc-game-shortcuts');
 side.setAttribute('aria-label','Opções dos jogos');
 side.hidden = true;
 const action = (title, detail) => {
  const button = make('button','pc-game-side-action');
  button.type = 'button';
  const label = make('span','pc-game-side-label');
  const status = make('small','',detail);
  label.append(make('strong','',title),status);
  const chevron = make('span','pc-game-side-arrow','›');
  chevron.setAttribute('aria-hidden','true');
  button.append(label,chevron);
  side.append(button);
  return {button,status};
 };
 const pauses = action('Lembretes de pausa','Durante esta sessão');
 const hydration = action('Hidratação','Acompanhe sua água ao longo do dia');
 pauses.button.setAttribute('aria-haspopup','dialog');
 pauses.button.addEventListener('click',() => {
  const gear = games.querySelector('.pb-room-top .v8-gear');
  if (!gear) return;
  gear.click();
  const dialog = document.getElementById('lab-timer-options-games');
  if (dialog?.open) {
   dialog.addEventListener('close',() => {
    if (desktop.matches && games.classList.contains('active')) pauses.button.focus({preventScroll:true});
   },{once:true});
  }
 });
 hydration.button.addEventListener('click',() => {
  if (document.getElementById('pcHydration')) window.show('pcHydration');
 });
 shortcuts.closest('.card').after(side);
 const breakList = document.getElementById('pbBreakList');
 const updatePauseCount = () => {
  const n = breakList?.querySelectorAll('.pb-break-row:not(.pc-break-water) input[type="checkbox"]:checked').length || 0;
  pauses.status.textContent = n === 0 ? 'Nenhuma pausa ativa nesta sessão'
   : n === 1 ? '1 pausa ativa nesta sessão' : n + ' pausas ativas nesta sessão';
 };
 const relaxTitle=relax?.querySelector('h2'), relaxCopy=relax?.querySelector('p');
 const refresh = () => {
  side.hidden = !desktop.matches;
  if(relaxTitle)relaxTitle.textContent=desktop.matches?'Pausa para água':'Hora de relaxar';
  if(relaxCopy)relaxCopy.textContent=desktop.matches?'Entre partidas, lembra de beber um pouco.':'Equilibre foco e diversão.';
 };
 desktop.addEventListener('change',refresh);
 if (breakList) {
  new MutationObserver(updatePauseCount).observe(breakList,{childList:true,subtree:true});
  breakList.addEventListener('change',updatePauseCount);
  updatePauseCount();
 }
 refresh();
})();
