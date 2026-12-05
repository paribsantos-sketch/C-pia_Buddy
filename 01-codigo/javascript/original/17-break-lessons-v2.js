(function(){
'use strict';
const key='pombuddy_game_breaks_v2';
const defaults=[{id:'agua',name:'Água',minutes:30,enabled:true},{id:'banheiro',name:'Banheiro',minutes:60,enabled:true},{id:'descanso',name:'Descanso',minutes:45,enabled:true}];
function load(){try{const x=JSON.parse(localStorage.getItem(key));return Array.isArray(x)?x:defaults.map(v=>({...v}))}catch(e){return defaults.map(v=>({...v}))}}
let breaks=load(),lastTick=0;
const list=document.getElementById('pbBreakList');
function save(){try{localStorage.setItem(key,JSON.stringify(breaks))}catch(e){}}
function render(){if(!list)return;list.replaceChildren();breaks.forEach(b=>{
 const row=document.createElement('div');row.className='pb-break-row';
 const check=document.createElement('input');check.type='checkbox';check.checked=b.enabled;check.title='Ativar pausa';check.onchange=()=>{b.enabled=check.checked;save()};
 const name=document.createElement('input');name.type='text';name.maxLength=45;name.value=b.name;name.setAttribute('aria-label','Nome da pausa');name.onchange=()=>{b.name=name.value.trim()||'Pausa';name.value=b.name;save()};
 const num=document.createElement('input');num.type='number';num.min='1';num.max='240';num.value=b.minutes;num.setAttribute('aria-label','Intervalo em minutos');num.onchange=()=>{b.minutes=Math.max(1,Math.min(240,Math.round(Number(num.value)||30)));num.value=b.minutes;save()};
 const unit=document.createElement('span');unit.textContent='min';
 const del=document.createElement('button');del.type='button';del.textContent='×';del.title='Remover pausa';del.onclick=()=>{breaks=breaks.filter(x=>x.id!==b.id);save();render()};
 row.append(check,name,num,unit,del);list.append(row);
 })}
 document.getElementById('pbAddBreak')?.addEventListener('click',()=>{breaks.push({id:'custom_'+Date.now(),name:'Nova pausa',minutes:30,enabled:true});save();render()});render();
 const auto=document.getElementById('pbAutoPause');try{auto.checked=localStorage.getItem('pb_auto_pause')==='1'}catch(e){}
 auto?.addEventListener('change',()=>{try{localStorage.setItem('pb_auto_pause',auto.checked?'1':'0')}catch(e){}});
 window.pbGameBreakTick=function(elapsed){if(elapsed<lastTick)lastTick=0;lastTick=elapsed;
 const due=breaks.filter(b=>b.enabled&&b.minutes>=1&&elapsed>0&&elapsed%(b.minutes*60)===0);
 if(!due.length)return;const names=due.map(x=>x.name).join(', ');
 const msg=document.getElementById('gameMessage');if(msg)msg.textContent='🔔 Hora da pausa: '+names+'.';
 if(typeof notify==='function')notify('Hora da pausa: '+names);
 if(auto?.checked&&typeof gameRunning!=='undefined'&&gameRunning){clearInterval(gameTick);gameRunning=false;document.getElementById('gameStart').textContent='▶ Continuar sessão'}
 };
 const lessonNames={Matemática:['Funções do 1º grau','Equações e problemas','Porcentagem e proporções'],Geografia:['Cartografia básica','Clima e vegetação','População e território'],História:['Brasil Colônia','Independência do Brasil','Revolução Industrial'],Português:['Interpretação de texto','Classes gramaticais','Pontuação']};
 const lessonList=document.getElementById('pbLessonList');
 function renderLessons(){if(!lessonList)return;lessonList.replaceChildren();const subject=document.getElementById('lessonFeatureTitle')?.textContent.split(':')[0]||'Matemática';
 (lessonNames[subject]||['Introdução','Conceitos principais','Exercícios']).forEach((name,i)=>{
 const row=document.createElement('div');row.className='pb-lesson-row';const ck=document.createElement('input');ck.type='checkbox';const id='pb_lesson_'+subject+'_'+i;try{ck.checked=localStorage.getItem(id)==='1'}catch(e){}
 ck.onchange=()=>{try{localStorage.setItem(id,ck.checked?'1':'0')}catch(e){}};
 const title=document.createElement('span');title.textContent=(i+1)+'. '+name;
 const link=document.createElement('a');link.href='https://www.youtube.com/results?search_query='+encodeURIComponent(subject+' '+name+' aula');link.target='_blank';link.rel='noopener noreferrer';link.textContent='▶ Procurar aula';row.append(ck,title,link);lessonList.append(row)
 })}
 document.querySelectorAll('.lesson-tile').forEach(x=>x.addEventListener('click',()=>setTimeout(renderLessons,0)));renderLessons();
})();