/* GitHub Pages dá a todos os projetos de uma conta a mesma origem.
   Este namespace separa os dados da cópia antes que qualquer tela leia ou grave. */
(() => {
 'use strict';
 const prefix='pomBuddyLab:pages:v1:';
 function scoped(storage){
  const keys=()=>{
   const items=[];
   for(let i=0;i<storage.length;i++){
    const name=storage.key(i);
    if(name?.startsWith(prefix))items.push(name.slice(prefix.length));
   }
   return items;
  };
  const view={
   get length(){return keys().length},
   key(i){return keys()[Number(i)]??null},
   getItem(k){return storage.getItem(prefix+String(k))},
   setItem(k,v){storage.setItem(prefix+String(k),String(v))},
   removeItem(k){storage.removeItem(prefix+String(k))},
   clear(){for(const k of keys())storage.removeItem(prefix+k)}
  };
  return new Proxy(view,{
   get(target,key){return key in target?Reflect.get(target,key):typeof key==='string'?target.getItem(key)??undefined:undefined},
   set(target,key,value){if(typeof key!=='string'||key in target)return false;target.setItem(key,value);return true},
   deleteProperty(target,key){if(typeof key!=='string'||key in target)return false;target.removeItem(key);return true}
  });
 }
 function emptyStore(){
  const map=new Map();
  return {get length(){return map.size},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,
    setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k),clear:()=>map.clear()};
 }
 for(const key of ['localStorage','sessionStorage']){
  let native;
  try{native=window[key];void native.length;}catch{native=emptyStore();}
  Object.defineProperty(window,key,{value:scoped(native),configurable:false});
 }
 // A base aponta aos recursos; uma âncora interna não deve reabrir o HTML bruto.
 window.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href^="#"]');
  if(!a)return;
  e.preventDefault();
  const hash=a.getAttribute('href');
  if(hash.length>1)history.replaceState(null,'',hash);
 });
})();
