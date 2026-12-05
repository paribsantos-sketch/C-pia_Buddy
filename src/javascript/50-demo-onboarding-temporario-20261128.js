
(() => {
  function iniciarDemonstracao() {
    const flow=document.getElementById('pbFlow');
    const login=document.getElementById('pbLoginStep');
    const pet=document.getElementById('pbPetStep');
    if(!flow || !login || !pet) return;
    // Não apaga contas, senhas, histórico ou configurações já salvas.
    flow.hidden=false;
    login.classList.add('active');
    pet.classList.remove('active');
    const counter=document.getElementById('pbStepCount');
    if(counter) counter.textContent='01 / 02';
    document.getElementById('pbProg2')?.classList.remove('on');
    document.getElementById('pbAuthForm')?.reset();
    const error=document.getElementById('pbAuthMessage');
    if(error) error.textContent='';
    const create=document.getElementById('pbCreate');
    const enter=document.getElementById('pbEnter');
    // Abrir diretamente em Criar conta, aproveitando o fluxo existente.
    if(create && enter && enter.textContent.trim()==='Entrar') create.click();
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',iniciarDemonstracao,{once:true});
  }else{
    iniciarDemonstracao();
  }
})();
