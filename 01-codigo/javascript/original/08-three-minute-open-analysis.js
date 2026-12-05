
(()=>{
 let elapsed=0,lastRun=0;
 const tick=()=>{
   if(document.visibilityState==='visible'){
     elapsed++;
     if(elapsed-lastRun>=180){
       lastRun=elapsed;
       if(typeof runBuddyAnalysis==='function' && typeof pbStats!=='undefined'){
         pbStats.lastAnalysis=pbStats.seconds;
         try{pbStore.set('stats',pbStats)}catch(e){}
         runBuddyAnalysis();
       }
     }
   }
 };
 setInterval(tick,1000);
})();
