/* Study materials for the selected discipline. Original text; external media is linked with credits. */
(()=>{
 'use strict';
 const section=document.querySelector('#labStudyMaterials'), host=section?.querySelector('#subjectMaterials'), carousel=document.getElementById('lessonCarousel');
 if(!host||!carousel||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
 const folder=new URL('.',document.currentScript.src);
 const names=['school','computing','humanas','stem'];
 const read=async(name)=>{
  try{
   const response=await fetch(new URL(name,folder),{credentials:'same-origin'});
   if(!response.ok)return null;
   return await response.json();
  }catch{return null;}
 };
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
 const categories=[['summary','Resumo','📄'],['exercises','Exercícios','✍️'],['review','Roteiro de revisão','📌']];
 const pack={};let videos=[],ready=false,failed=false,opener=null;
 const activeSubject=()=>carousel.querySelector('button.lesson-tile.active b')?.textContent.trim()||'';
 const normalized=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const dialog=el('dialog','lab-material-dialog');
 dialog.setAttribute('aria-labelledby','lab-material-title');
 const title=el('h2');title.id='lab-material-title';const head=el('div','lab-material-head');
 const close=el('button','lab-material-close','×');close.type='button';close.setAttribute('aria-label','Fechar material');
 head.append(title,close);const body=el('div','lab-material-body');dialog.append(head,body);document.body.append(dialog);
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{if(opener?.isConnected)opener.focus({preventScroll:true});});
 let downOutside=false;
 dialog.addEventListener('pointerdown',e=>{downOutside=e.target===dialog;});
 dialog.addEventListener('click',e=>{if(downOutside&&e.target===dialog)dialog.close();downOutside=false;});
 function showMaterial(key,label,subject,entry,button){
  opener=button;title.textContent=label+' · '+subject;body.replaceChildren();
  body.append(el('p','lab-material-caption','Material de revisão do PomBuddy. Use como apoio e confira o conteúdo da sua turma.'));
  if(key==='exercises'){
   const list=el('ol','lab-material-exercises');
   for(const [question,answer] of entry.exercises){
    const item=el('li'),correction=el('details','lab-material-answer');
    correction.append(el('summary','','Ver resposta'),el('p','',answer));
    item.append(el('p','',question),correction);list.append(item);
   }
   body.append(list);
  }else{
   const list=el(key==='review'?'ol':'ul','lab-material-list');
   for(const line of entry[key])list.append(el('li','',line));
   body.append(list);
  }
  dialog.showModal();body.scrollTop=0;close.focus({preventScroll:true});
 }
 function safeLink(url,label){
  try{
   const u=new URL(url);
   if(u.protocol!=='https:')return null;
   const a=el('a','',label);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;
  }catch{return null;}
 }
 const forSubject=(v,subject)=>v.subjects?.some(s=>normalized(s)===normalized(subject));
 const library=carousel.closest('.lesson-card'), videosBox=el('details','lab-open-videos');
 if(library){
  videosBox.append(el('summary','','Videoaulas com licença verificada'));
  videosBox.append(el('div','lab-open-videos-list'));library.append(videosBox);
  library.querySelector('#pbLessons')?.append(el('p','lab-material-search-note','“Buscar aula” abre uma busca geral. A licença dos resultados não foi verificada.'));
 }
 function showVideos(subject){
  const vhost=videosBox.lastElementChild;if(!library||!vhost)return;
  vhost.replaceChildren();
  if(!ready){vhost.append(el('p','','Carregando as fontes…'));return;}
  const list=videos.filter(v=>v.kind!=='reading'&&forSubject(v,subject));
  if(!list.length){vhost.append(el('p','',!subject?'Escolha uma matéria para ver as fontes.':'Ainda não há uma videoaula com licença verificada para esta matéria.'));return;}
  vhost.append(el('p','','Links para as fontes originais. Para reutilizar, confira as condições da licença e dê o crédito indicado.'));
  for(const source of list){
   const item=el('div','lab-open-video'),link=safeLink(source.url,source.title);
   if(!link)continue;
   const description=el('small','',[source.author,source.language,source.platform,source.license].filter(Boolean).join(' · '));
   item.append(link,description);
   const proof=safeLink(source.proof,'Conferir licença');if(proof)item.append(proof);
   if(source.youtube){const yt=safeLink(source.youtube,'Assistir no YouTube');if(yt)item.append(yt);}
   vhost.append(item);
  }
 }
 function update(){
  const subject=activeSubject();const entry=pack[normalized(subject)];
  host.replaceChildren();
  const heading=section.querySelector('h2');
  if(heading){heading.textContent=subject?'Para revisar: '+subject:'Escolha uma matéria acima';}
  const note=section.querySelector('.material-note');
  if(note)note.hidden=true;
  if(!ready){host.append(el('p','lab-material-caption','Carregando materiais…'));}
  else if(!subject){host.append(el('p','lab-material-caption','Escolha uma matéria em Videoaulas para ver os materiais.'));}
  else if(!entry){host.append(el('p','lab-material-caption',failed?'Não consegui carregar um material verificado para esta matéria.':'Ainda não há material de apoio publicado para esta matéria.'));}
  else for(const [key,label,icon] of categories){
   if(!Array.isArray(entry[key])||!entry[key].length)continue;
   const b=el('button','lab-material-button');b.type='button';b.setAttribute('aria-haspopup','dialog');
   const art=el('span','',icon),arrow=el('span','lab-material-arrow','›');
   art.setAttribute('aria-hidden','true');arrow.setAttribute('aria-hidden','true');
   b.append(art,el('span','',label),arrow);
   b.addEventListener('click',()=>showMaterial(key,label,subject,entry,b));
   host.append(b);
  }
  if(ready){
   const readings=videos.filter(v=>v.kind==='reading'&&forSubject(v,subject));
   if(readings.length){
    const related=el('div','lab-open-videos-list');
    related.append(el('p','','Leitura complementar de fontes abertas'));
    for(const source of readings){
     const item=el('div','lab-open-video'),link=safeLink(source.url,source.title);
     if(link){item.append(link,el('small','',[source.author,source.language,source.license].join(' · ')));related.append(item);}
    }
    host.append(related);
   }
  }
  showVideos(subject);
 }
 const lessonList=document.getElementById('pbLessonList');
 function labelExternalSearch(){
  for(const a of lessonList?.querySelectorAll('.pb-lesson-row>a')||[]){
   a.title='Busca geral no YouTube; a licença dos resultados não foi verificada.';
   if(a.textContent!=='Buscar aula')a.textContent='Buscar aula';
  }
 }
 if(lessonList)new MutationObserver(labelExternalSearch).observe(lessonList,{childList:true});
 new MutationObserver(update).observe(carousel,{childList:true});
 labelExternalSearch();update();
 Promise.all([...names.map(n=>read('lab-study-materials-'+n+'.json')),read('lab-study-open-videos.json')]).then(data=>{
  const v=data.pop();videos=Array.isArray(v)?v:[];
  for(const file of data)if(file)for(const [name,entry] of Object.entries(file)){
   if(entry&&categories.every(([key])=>Array.isArray(entry[key])&&entry[key].length))pack[normalized(name)]=entry;
  }
  failed=data.some(x=>!x);ready=true;update();
 });
})();
