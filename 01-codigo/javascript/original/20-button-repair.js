
(()=>{
const $=id=>document.getElementById(id);
const oldShow=window.show;
window.show=function(id){if(!$(id)){notify('Área indisponível.');return}oldShow(id);document.querySelectorAll('.pb-mnav[data-screen]').forEach(b=>b.classList.toggle('active',b.dataset.screen===id));};
const oldMode=window.selectPomMode;
window.selectPomMode=function(kind,b){if(kind==='jogos'){show('games');return}oldMode(kind,b)};
const max=$('gameMax');if(max){const o=new Option('Sem limite','0');max.add(o);max.value='0';}
const obsolete=$('gameBreakEvery');if(obsolete)obsolete.parentElement.hidden=true;
const custom=$('gameBreakCustom');if(custom)custom.hidden=true;
const game=$('games');
const open=game.querySelector('button[onclick*="Lista de jogos"]');
if(open){open.textContent='Gerenciar meus jogos';open.onclick=()=>{const grid=game.querySelector('.pb-shortcut-list,.shortcut-grid');grid?.scrollIntoView({behavior:'smooth',block:'center'});grid?.querySelector('button:last-child')?.focus();notify('Adicione ou remova jogos nos acessos rápidos.');}}
const prefs=[...$('settings').querySelectorAll('input[type=checkbox]')];
try{const saved=JSON.parse(localStorage.getItem('pb_preferences_v2')||'null');if(saved)prefs.forEach((x,i)=>x.checked=!!saved[i]);}catch(e){}
const save=$('settings').querySelector('button[onclick*="Preferências salvas"]');
if(save)save.onclick=()=>{try{localStorage.setItem('pb_preferences_v2',JSON.stringify(prefs.map(x=>x.checked)));notify('Preferências salvas neste navegador.')}catch(e){notify('Não foi possível salvar neste navegador.')}};
const oldToggle=window.toggleTimer;
window.toggleTimer=function(){if(secs<=0)resetTimer();oldToggle()};
})();
