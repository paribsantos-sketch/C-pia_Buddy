
(function(){'use strict';
const list=document.getElementById('pbDesktopAgendaList'),count=document.getElementById('pbDesktopAgendaCount');if(!list)return;
const key='pombuddy_agenda_v1';
function render(){
 let items=[];try{const raw=(window.pbSafeStorage||localStorage).getItem(key);items=JSON.parse(raw||'[]');if(!Array.isArray(items))items=[]}catch(e){items=[]}
 const now=new Date(),date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const today=items.filter(x=>x.date===date).sort((a,b)=>a.start-b.start);list.replaceChildren();
 const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
 const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 if(!today.length)list.append(make('p','','Nenhum compromisso marcado para hoje. Clique em “Marcar compromisso” para começar.'));
 today.slice(0,4).forEach(item=>{const row=make('div','pb-da-item'+(item.done?' is-done':'')),time=make('span','pb-da-time',(item.point?fmt(item.start):fmt(item.start)+'–'+fmt(item.end))),body=make('div','pb-da-item-text'),title=make('strong','',item.title),type=make('small','',item.type==='tarefa'?'Afazer flexível':'Compromisso fixo'),check=make('input');check.type='checkbox';check.checked=!!item.done;check.setAttribute('aria-label','Concluir '+item.title);check.addEventListener('change',()=>{try{const stored=JSON.parse((window.pbSafeStorage||localStorage).getItem(key)||'[]');const target=stored.find(x=>x.id===item.id);if(target){target.done=check.checked;(window.pbSafeStorage||localStorage).setItem(key,JSON.stringify(stored));render();const v=document.getElementById('pbAgViewDate');if(v&&v.value===date)v.dispatchEvent(new Event('change'))}}catch(e){check.checked=!check.checked}});body.append(title,type);row.append(check,time,body);list.append(row)});
 count.textContent=today.length?today.length+' compromisso'+(today.length===1?'':'s')+' hoje':'';
 if(today.length>4)list.append(make('p','',`Mais ${today.length-4} item(ns) na agenda completa.`));
}
document.addEventListener('click',e=>{if(e.target.closest('[data-screen="home"]')||e.target.closest('.pb-da-add'))setTimeout(render,0)},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});window.addEventListener('pageshow',render);window.addEventListener('storage',render);
const form=document.getElementById('pbAgendaForm');if(form)form.addEventListener('submit',()=>setTimeout(render,0));
const agenda=document.getElementById('agenda');if(agenda){new MutationObserver(()=>{if(document.getElementById('home')?.classList.contains('active'))render()}).observe(agenda,{attributes:true,attributeFilter:['class']})}
render();
})();
