// Desktop-only hydration. Uses local storage and in-app reminders, never push notifications.
(()=>{
 'use strict';
 const desktop=matchMedia('(min-width:801px)');
 const monthKey=now=>[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const minute=60000,key='pombuddy_lab_hydration_pc_v1',choices=[30,45,60];
 const storage=window.pbSafeStorage;
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const button=(txt,fn,cls='lab-btn')=>{const b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b};
 const clean=raw=>({
  interval:choices.includes(raw?.interval)?raw.interval:30,
  next:Number.isFinite(raw?.next)&&raw.next>=0?raw.next:0,
  day:typeof raw?.day==='string'?raw.day:'',
  glasses:Number.isInteger(raw?.glasses)&&raw.glasses>=0?raw.glasses:0
 });
 const read=()=>{try{return clean(JSON.parse(storage?.getItem(key)||'null'))}catch{return clean(null)}};
 let prefs=read();
 const syncDay=()=>{
  const day=monthKey(new Date());
  if(prefs.day!==day){prefs.day=day;prefs.glasses=0;}
 };
 const save=()=>{try{storage?.setItem(key,JSON.stringify(prefs))}catch{}};
 const update=()=>{prefs=read();syncDay();};
 const root=el('section','screen');root.id='pcHydration';
 const heading=el('div','title pc-hydro-head'), intro=el('div');
 intro.append(el('h1','','Hidratação'),el('p','','Lembretes de água ao longo do seu dia.'));
 const art=el('img','pc-hydro-art');art.alt='';
 heading.append(intro,art);
 const columns=el('div','pc-hydro-grid'), day=el('section','pc-hydro-card'), reminders=el('section','pc-hydro-card');
 const amount=el('p','pc-hydro-amount'),status=el('p','pc-hydro-status');status.setAttribute('role','status');
 const feedback=el('p','pc-hydro-feedback');feedback.setAttribute('aria-live','polite');
 const register=button('+ Registrar um copo',()=>change(1),'lab-btn lab-main');
 const undo=button('Desfazer último registro',()=>change(-1));
 day.append(el('h2','','Hoje'),amount,register,undo,feedback);
 const chipRow=el('div','pc-hydro-intervals');chipRow.setAttribute('role','group');chipRow.setAttribute('aria-label','Intervalo entre os lembretes');
 const chips=choices.map(number=>button(number+' min',()=>{update();prefs.interval=number;if(prefs.next)prefs.next=Date.now()+number*minute;save();render()}));
 chipRow.append(...chips);
 const toggle=button('',()=>{update();prefs.next=prefs.next?0:Date.now()+prefs.interval*minute;save();render();},'lab-btn lab-main');
 reminders.append(el('h2','','Lembretes de água'),el('p','','A cada'),chipRow,toggle,status,el('p','pc-hydro-note','Os lembretes funcionam no PC enquanto o PomBuddy está aberto. Não são notificações do sistema.'));
 columns.append(day,reminders);root.append(heading,columns);
 const link=button('Hidratação',()=>window.show(root.id),'nav pc-hydro-nav');link.dataset.screen=root.id;
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
 icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.8');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M12 3c2.7 4.1 6.5 8 6.5 12a6.5 6.5 0 1 1-13 0c0-4 3.8-7.9 6.5-12Z');icon.append(path);link.prepend(icon);
 const notice=el('aside','pc-hydro-notice');notice.hidden=true;notice.setAttribute('aria-label','Lembrete de hidratação');
 const noticeText=el('p');noticeText.setAttribute('role','status');
 notice.append(noticeText,button('Registrar um copo',()=>change(1)),button('Fechar aviso',()=>notice.hidden=true));
 function change(delta){
  update();prefs.glasses=Math.max(0,prefs.glasses+delta);save();render();
  feedback.textContent=delta>0?'Copo registrado.':'Último registro desfeito.';
  notice.hidden=true;
 }
 function render(){
  const pet=typeof pbProfile==='undefined'?'Capivara':pbProfile?.pet||'Capivara';
  const src=typeof pbDecor==='function'?pbDecor(pet,'reading'):'home-cap-reading.png';
  if(art.getAttribute('src')!==src)art.src=src;
  amount.textContent=prefs.glasses===1?'1 copo registrado':prefs.glasses+' copos registrados';
  undo.hidden=!prefs.glasses;
  chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(prefs.interval===choices[i])));
  toggle.textContent=prefs.next?'Desativar lembretes':'Ativar lembretes';
  status.textContent=prefs.next?'Próximo horário: '+new Date(prefs.next).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.':'Lembretes desativados.';
 }
 const oldShow=window.show;
 window.show=function(id,...args){
  const result=oldShow.call(this,id,...args);
  if(id===root.id&&desktop.matches){update();render();}
  return result;
 };
 function mount(){
  if(desktop.matches){
   const main=document.querySelector('.app main'),nav=document.querySelector('.app aside');
   if(main&&!root.isConnected)main.append(root);
   if(nav&&!link.isConnected){const game=nav.querySelector('[data-screen="games"]');if(game)game.after(link);else nav.append(link);}
   if(!notice.isConnected)document.body.append(notice);
   update();render();
  }else{
   if(root.classList.contains('active'))window.show('home');
   root.remove();link.remove();notice.remove();notice.hidden=true;
  }
 }
 let displayUntil=0;
 function tick(){
  if(!desktop.matches)return;
  update();const now=Date.now();
  if(prefs.next&&now>=prefs.next){
   prefs.next=now+prefs.interval*minute;save();
   notice.hidden=false;noticeText.textContent='Pausa rápida: que tal beber um pouco de água?';displayUntil=now+60000;
  }else if(!notice.hidden&&now>=displayUntil)notice.hidden=true;
  if(root.classList.contains('active'))render();
 }
 desktop.addEventListener('change',mount);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
 window.addEventListener('storage',e=>{if(e.key===key&&desktop.matches){update();render();}});
 setInterval(tick,5000);
 mount();

 // Move the default water reminder out of desktop Jogos without deleting or altering its mobile setting.
 const gameKey='pombuddy_game_breaks_v2';
 const defaults=[{id:'agua',name:'Água',minutes:30,enabled:true},{id:'banheiro',name:'Banheiro',minutes:60,enabled:true},{id:'descanso',name:'Descanso',minutes:45,enabled:true}];
 const getBreaks=()=>{try{const a=JSON.parse(localStorage.getItem(gameKey)||'null');return Array.isArray(a)?a:defaults}catch{return defaults}};
 const isWater=item=>item?.id==='agua'||/^\s*(?:[áa]gua|hidrata[cç][aã]o)\s*$/i.test(item?.name||'');
 const legacyBreak=window.pbGameBreakTick;
 if(typeof legacyBreak==='function'){
  window.pbGameBreakTick=function(elapsed){
   if(!desktop.matches)return legacyBreak.call(this,elapsed);
   const due=getBreaks().filter(b=>b?.enabled&&!isWater(b)&&Number(b.minutes)>=1&&elapsed>0&&elapsed%(Number(b.minutes)*60)===0);
   if(!due.length)return;
   const text='Hora da pausa: '+due.map(b=>b.name).join(', ');
   const message=document.getElementById('gameMessage');if(message)message.textContent=text+'.';
   window.notify?.(text);
   if(document.getElementById('pbAutoPause')?.checked&&typeof gameRunning!=='undefined'&&gameRunning)window.toggleGameTimer?.();
  };
 }
 const breakList=document.getElementById('pbBreakList');
 const gameMessage=document.getElementById('gameMessage');
 const classify=()=>{
  const entries=getBreaks();
  [...(breakList?.children||[])].forEach((row,i)=>row.classList.toggle('pc-break-water',isWater(entries[i])));
  if(desktop.matches&&gameMessage?.textContent.startsWith('Lembretes de água'))gameMessage.textContent='Lembretes de banheiro e descanso aparecem durante a sessão. Água fica na aba Hidratação.';
  if(!desktop.matches&&gameMessage?.textContent.includes('Água fica na aba Hidratação.'))gameMessage.textContent='Lembretes de água, banheiro e descanso aparecem durante a sessão.';
 };
 if(breakList){new MutationObserver(classify).observe(breakList,{childList:true});breakList.addEventListener('change',classify);}
 if(gameMessage)new MutationObserver(classify).observe(gameMessage,{childList:true});
 desktop.addEventListener('change',classify);
 classify();
})();
