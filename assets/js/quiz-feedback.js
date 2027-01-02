/* Shared answer feedback for every PracticeKarlo quiz. */
(() => {
  'use strict';
  if (window.PracticeKarloFeedback) return;
  const expressions = Object.freeze({
    correct: Object.freeze(['Excellent','क्या बात है।','सही है','वाह!','wow!','करते रहो!','Keep doing','You are good!','Concep clear है','Outstanding!','Yo bro!']),
    incorrect: Object.freeze(['नहीं नहीं!','Try again!','Question ध्यान से पढ़ो','पगला!','इतना नहीं पता!','दिन भर mobile!','भक!','ई ना चॉलबे!','ठीक से सोचऽ!'])
  });
  let last = '';
  const style = document.createElement('style');
  style.textContent = `
    .pkf-cell{display:flex;flex-direction:column;gap:4px;min-width:0;min-height:0;width:100%}
    .pkf-cell>button{width:100%;min-width:0}
    .pkf-message{display:block;width:100%;padding:7px 10px;border-radius:10px;font:900 clamp(18px,2.1vw,48px)/1.2 system-ui,'Hind',sans-serif;text-align:center;overflow-wrap:anywhere;letter-spacing:.01em;scroll-margin-bottom:155px}
    .pkf-message.pkf-correct{color:#8dffc0;background:#0b432b;border:2px solid #51ff9a;text-shadow:0 0 10px #54ff9e,0 0 24px #21ff72;box-shadow:0 0 15px #19f273b0,inset 0 0 14px #25e98866}
    .pkf-message.pkf-incorrect{color:#ff9aaa;background:#4d1726;border:2px solid #ff536f;text-shadow:0 0 10px #ff536f,0 0 22px #ff234f;box-shadow:0 0 16px #ff3459a0;animation:pkf-shake .35s ease-out}
    .pkf-detail{display:block;margin-top:5px;font-size:.65em;font-weight:700;line-height:1.28;text-shadow:none}
    .pkf-correct-choice{box-shadow:0 0 0 3px #5bffa1,0 0 28px #40ff8ccc!important}
    .pkf-incorrect-choice{box-shadow:0 0 0 3px #ff6c83,0 0 22px #ff4058ad!important;animation:pkf-shake .35s ease-out}
    .pkf-confetti-layer{position:fixed;inset:0;z-index:2147482000;pointer-events:none;overflow:hidden}
    .pkf-confetti-layer i{position:absolute;left:50%;top:50%;width:clamp(7px,.8vw,16px);height:clamp(12px,1.3vw,26px);border-radius:2px;background:var(--pkf-colour);box-shadow:0 0 12px var(--pkf-colour);animation:pkf-burst 1s cubic-bezier(.15,.7,.25,1) forwards}
    @keyframes pkf-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-2px)}}
    @keyframes pkf-burst{0%{opacity:1;transform:translate(-50%,-50%) scale(.4)}60%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--pkf-x)),calc(-50% + var(--pkf-y))) rotate(var(--pkf-turn))}}
    @media(max-width:760px){.pkf-message{font-size:clamp(16px,4vw,23px);padding:5px 7px}}
    @media(min-width:2200px){.pkf-message{font-size:clamp(44px,2.4vw,82px)}}
    @media(prefers-reduced-motion:reduce){.pkf-message,.pkf-incorrect-choice,.pkf-confetti-layer i{animation:none}}
  `;
  document.head.appendChild(style);
  function next(kind){
    const pool=expressions[kind==='correct'?'correct':'incorrect'];
    const available=pool.filter(value=>value!==last);
    const message=available[Math.floor(Math.random()*available.length)];
    last=message;
    return message;
  }
  function clear(){
    document.querySelectorAll('.pkf-message').forEach(node=>node.remove());
    document.querySelectorAll('.pkf-correct-choice,.pkf-incorrect-choice').forEach(node=>node.classList.remove('pkf-correct-choice','pkf-incorrect-choice'));
    document.querySelectorAll('.pkf-cell[data-pkf-owned]').forEach(cell=>{
      const option=cell.querySelector(':scope > button');
      if(option&&cell.parentNode)cell.replaceWith(option);
    });
  }
  function celebrate(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const old=document.querySelector('.pkf-confetti-layer');
    if(old)old.remove();
    const layer=document.createElement('div');layer.className='pkf-confetti-layer';layer.setAttribute('aria-hidden','true');
    const colours=['#52ffa6','#ebff70','#ffd568','#6cddff','#ff80cb','#ffffff'];
    const reach=Math.hypot(innerWidth,innerHeight)*.56;
    for(let i=0;i<110;i++){
      const piece=document.createElement('i'),angle=Math.random()*Math.PI*2,radius=reach*(.35+Math.random()*.65);
      piece.style.setProperty('--pkf-colour',colours[i%colours.length]);
      piece.style.setProperty('--pkf-x',Math.cos(angle)*radius+'px');
      piece.style.setProperty('--pkf-y',Math.sin(angle)*radius+'px');
      piece.style.setProperty('--pkf-turn',(Math.random()*800-400)+'deg');
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(()=>layer.remove(),1100);
  }
  function show({kind,option,details,animate=true}){
    clear();
    if(!(option instanceof HTMLElement)||!option.isConnected)return '';
    const result=kind==='correct'?'correct':'incorrect';
    const expression=next(result);
    let cell=option.parentElement;
    if(!cell?.matches('.option-cell,.option-wrap,.pkf-cell')){
      cell=document.createElement('div');cell.className='pkf-cell';cell.dataset.pkfOwned='true';
      option.replaceWith(cell);cell.appendChild(option);
    }
    const node=document.createElement('div');
    node.className='pkf-message pkf-'+result;node.setAttribute('role','status');node.setAttribute('aria-live','polite');node.textContent=expression;
    if(details){const more=document.createElement('span');more.className='pkf-detail';more.textContent=details;node.appendChild(more)}
    cell.appendChild(node);
    option.classList.add(result==='correct'?'pkf-correct-choice':'pkf-incorrect-choice');
    requestAnimationFrame(()=>{if(node.isConnected)node.scrollIntoView({block:'nearest',behavior:'smooth'})});
    if(result==='correct'&&animate)celebrate();
    return expression;
  }
  document.addEventListener('click',event=>{
    if(event.target.closest('.option,.q-option,.opt,.opt-btn,[data-option]'))clear();
  },true);
  window.PracticeKarloFeedback=Object.freeze({expressions,next,clear,show,celebrate});
})();
