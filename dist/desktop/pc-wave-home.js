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
  if(!desktop.matches){week.remove();signature='';return;}
  if(!week.isConnected)target.append(week);
  if(!home.classList.contains('active'))return;
  const now=new Date(),monday=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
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
