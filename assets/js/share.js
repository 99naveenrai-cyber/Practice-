/* Site share links: keep these codes stable once published. */
(() => {
  const pages = {
    hm:'/', q0:'/qindex.html', p5:'/pahada-quiz.html', p1:'/pahada-quiz-1.html',
    ir:'/index_rectified.html', i1:'/index-1.html', rv:'/ideakdc_reflection_video_10mcq_sound.html',
    cp:'/c9-pythagoras.html', cs:'/c6-sst.html', ba:'/battle-admin.html',
    pg:'/9th/maths/pythagoras-basics/', sc:'/6th/sst/indian-states-capitals/',
    rl:'/10th/science/chapter10/reflection-of-light/', qe:'/10th/maths/quadratic-equations/',
    c1:'/11th/chemistry/?chapter=1',c2:'/11th/chemistry/?chapter=2',
    c3:'/11th/chemistry/?chapter=3',c4:'/11th/chemistry/?chapter=4'
  };
  const code = new URLSearchParams(location.search).get('s');
  if (code && Object.prototype.hasOwnProperty.call(pages, code)) {
    const destination = pages[code];
    if (location.pathname !== destination || location.search) {
      location.replace(destination);
      return;
    }
  }
  const normalPath = location.pathname.replace(/index\.html$/i, '') || '/';
  const currentPath = normalPath.endsWith('/') ? normalPath : normalPath;
  const currentCode = Object.keys(pages).find(key => pages[key] === currentPath + location.search) || Object.keys(pages).find(key => pages[key] === currentPath);
  const shortUrl = currentCode ? location.origin + (currentCode === 'hm' ? '/' : '/?s=' + currentCode) : location.href.split('#')[0];

  const style = document.createElement('style');
  style.textContent = `
    .pk-share-root{position:fixed;right:clamp(12px,2.5vw,28px);bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;font-family:Arial,sans-serif;line-height:1.35}
    .pk-share-root{display:flex;flex-direction:column;align-items:center;gap:2px}
    .pk-share-heart{position:relative;width:104px;height:98px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 15px rgba(91,13,47,.35));transition:transform .22s ease,filter .22s ease}
    .pk-share-heart:hover{transform:translateY(-3px) scale(1.06);filter:drop-shadow(0 11px 20px rgba(91,13,47,.45))}
    .pk-share-heart:active{transform:scale(.96)}.pk-share-heart:focus-visible,.pk-share-copy:focus-visible,.pk-share-action:focus-visible,.pk-share-close:focus-visible{outline:3px solid #ffd86c;outline-offset:3px}
    .pk-share-copy{display:grid;place-items:center;width:36px;height:36px;border:1px solid #dfb8c7;border-radius:50%;background:#fff;color:#35222d;padding:7px;box-shadow:0 3px 10px rgba(48,19,30,.2);cursor:pointer}.pk-share-copy:hover{background:#fff1f6}.pk-share-copy.copied{background:#baf4cc;border-color:#168d56}.pk-share-copy svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .pk-share-heart svg{display:block;width:100%;height:100%}.pk-share-heart span{position:absolute;left:0;right:0;top:39px;text-align:center;color:#fff;font-size:18px;font-weight:800;letter-spacing:.3px;text-shadow:0 1px 2px rgba(66,0,26,.5)}
    .pk-share-panel{position:absolute;right:0;bottom:calc(100% + 9px);width:min(320px,calc(100vw - 24px));padding:16px;border:1px solid #ecd6df;border-radius:19px;background:#fff;color:#2e2431;box-shadow:0 18px 50px rgba(24,22,42,.25);animation:pk-share-pop .3s cubic-bezier(.2,.9,.3,1.15) both}
    .pk-share-panel[hidden],.pk-share-nudge[hidden]{display:none}.pk-share-panel h2{font-size:18px;margin:0 28px 3px 0;color:#321d2a}.pk-share-panel p{font-size:12px;margin:0 0 12px;color:#665763}
    .pk-share-close{position:absolute;right:12px;top:10px;border:0;border-radius:50%;background:#f5edf0;color:#483841;width:29px;height:29px;font-size:19px;line-height:1;cursor:pointer}
    .pk-share-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pk-share-action{display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:41px;padding:8px;border:1px solid #e7d7de;border-radius:10px;background:#fdf9fb;color:#362633;font:700 13px Arial,sans-serif;cursor:pointer}.pk-share-action:hover{background:#fff0f5;border-color:#dc8eaa}
    .pk-share-status{min-height:16px;margin-top:7px;color:#17623f;font-size:12px;font-weight:700}
    .pk-share-nudge{position:fixed;left:50%;top:50%;right:auto;bottom:auto;width:min(360px,calc(100vw - 32px));padding:23px 42px 22px 23px;border:2px solid #168d56;border-radius:14px;background:linear-gradient(135deg,#d9ffe7 0%,#a9efce 48%,#8fe2bc 100%);color:#142019;box-shadow:0 0 0 6px rgba(31,191,122,.2),0 0 38px rgba(31,191,122,.7),0 20px 55px rgba(8,45,25,.25);font-size:17px;font-weight:800;text-align:center;animation:pk-nudge-pop .35s cubic-bezier(.2,.9,.3,1.15) both}.pk-share-nudge .pk-share-nudge-hindi{display:block;margin-top:5px;font-size:16px}.pk-share-nudge .pk-share-nudge-action{display:block;margin:12px auto 0;padding:2px 4px;border:0;background:none;color:#064b31;font:800 15px Arial,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}.pk-share-nudge .pk-share-nudge-action:hover{color:#087e4c}.pk-share-nudge .pk-share-nudge-action:focus-visible,.pk-share-nudge .pk-share-nudge-close:focus-visible{outline:3px solid #064b31;outline-offset:3px}.pk-share-nudge .pk-share-nudge-close{position:absolute;right:8px;top:7px;border:0;background:none;font-size:22px;color:#173c26;cursor:pointer}
    @keyframes pk-nudge-pop{from{opacity:0;transform:translate(-50%,-50%) scale(.9)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
    .pk-share-nudge.is-hiding{pointer-events:none;animation:pk-nudge-to-heart .68s cubic-bezier(.3,.15,.45,1) both}
    @keyframes pk-nudge-to-heart{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}65%{opacity:.82}100%{opacity:0;transform:translate(calc(-50% + var(--pk-target-x)),calc(-50% + var(--pk-target-y))) scale(.08)}}
    .pk-share-heart.return-attention{animation:pk-heart-attention .8s ease-out}
    @keyframes pk-heart-attention{0%,100%{transform:scale(1);filter:drop-shadow(0 8px 15px rgba(91,13,47,.35))}45%{transform:scale(1.16);filter:drop-shadow(0 0 21px rgba(31,191,122,.9))}}
    .pk-share-confetti{position:absolute;left:50%;top:46px;width:7px;height:11px;border-radius:2px;background:var(--pk-color);pointer-events:none;animation:pk-confetti-burst .7s ease-out forwards}
    @keyframes pk-confetti-burst{0%{opacity:1;transform:translate(-50%,-50%) rotate(0) scale(.5)}60%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--pk-x)),calc(-50% + var(--pk-y))) rotate(var(--pk-turn)) scale(.85)}}
    @keyframes pk-share-pop{from{opacity:0;transform:translateY(12px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
    @media(prefers-reduced-motion:reduce){.pk-share-heart,.pk-share-panel,.pk-share-nudge,.pk-share-nudge.is-hiding,.pk-share-confetti{animation:none;transition:none}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');root.className='pk-share-root';
  root.innerHTML = '<button class="pk-share-heart" type="button" aria-label="Share this page" aria-expanded="false"><svg viewBox="0 0 104 98" aria-hidden="true" focusable="false"><defs><linearGradient id="pk-heart-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff5e84"/><stop offset="1" stop-color="#bd1853"/></linearGradient></defs><path d="M52 91C46 86 8 56 5 32 2 13 16 4 30 5c10 0 17 6 22 14C57 11 64 5 74 5c14-1 28 8 25 27-3 24-41 54-47 59Z" fill="url(#pk-heart-gradient)" stroke="#fff" stroke-width="2"/></svg><span>share</span></button><button class="pk-share-copy" type="button" aria-label="Copy link to this page" title="Copy link"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button><div class="pk-share-nudge" hidden>Check your friends’ preparation<span class="pk-share-nudge-hindi" lang="hi">अपने दोस्तों की तैयारी जाँचें</span><button class="pk-share-nudge-action" type="button">Share now ↗</button><button class="pk-share-nudge-close" type="button" aria-label="Close share tip">×</button></div><section class="pk-share-panel" role="dialog" aria-label="Share this page" hidden><button class="pk-share-close" type="button" aria-label="Close share options">×</button><h2>Share this page</h2><p>Choose how to send this page.</p><div class="pk-share-actions"></div><div class="pk-share-status" role="status"></div></section>';
  document.body.appendChild(root);
  const heart=root.querySelector('.pk-share-heart'),panel=root.querySelector('.pk-share-panel'),nudge=root.querySelector('.pk-share-nudge'),actions=root.querySelector('.pk-share-actions'),status=root.querySelector('.pk-share-status');
  const encoded=encodeURIComponent(shortUrl),message=encodeURIComponent(document.title+' '+shortUrl);
  const action=(label,href)=>{const link=document.createElement('a');link.className='pk-share-action';link.textContent=label;link.href=href;if(href.startsWith('https:')){link.target='_blank';link.rel='noopener noreferrer'}actions.appendChild(link)};
  action('WhatsApp','https://wa.me/?text='+message);
  action('Facebook','https://www.facebook.com/sharer/sharer.php?u='+encoded);
  action('Text message','sms:?body='+message);
  const copyLink=async()=>{try{await navigator.clipboard.writeText(shortUrl)}catch{const box=document.createElement('textarea');box.value=shortUrl;document.body.appendChild(box);box.select();document.execCommand('copy');box.remove()}status.textContent='Link copied';const quickCopy=root.querySelector('.pk-share-copy');quickCopy.classList.add('copied');quickCopy.setAttribute('aria-label','Link copied');setTimeout(()=>{status.textContent='';quickCopy.classList.remove('copied');quickCopy.setAttribute('aria-label','Copy link to this page')},2500)};
  const copy=document.createElement('button');copy.type='button';copy.className='pk-share-action';copy.textContent='Copy link';copy.onclick=copyLink;actions.appendChild(copy);
  root.querySelector('.pk-share-copy').onclick=copyLink;
  const close=()=>{panel.hidden=true;heart.setAttribute('aria-expanded','false')};
  const burstConfetti=()=>{const colors=['#ffdc61','#fc719e','#51d8c5','#9b83f5','#fff'];for(let i=0;i<12;i++){const piece=document.createElement('i');piece.className='pk-share-confetti';piece.setAttribute('aria-hidden','true');const angle=(i/12)*Math.PI*2,distance=36+(i%3)*12;piece.style.setProperty('--pk-x',Math.cos(angle)*distance+'px');piece.style.setProperty('--pk-y',Math.sin(angle)*distance+'px');piece.style.setProperty('--pk-turn',((i%2?1:-1)*(130+i*23))+'deg');piece.style.setProperty('--pk-color',colors[i%colors.length]);root.appendChild(piece);setTimeout(()=>piece.remove(),700)}};
  const hideNudge=()=>{if(nudge.hidden||nudge.classList.contains('is-hiding'))return;const promptRect=nudge.getBoundingClientRect(),heartRect=heart.getBoundingClientRect();nudge.style.setProperty('--pk-target-x',heartRect.left+heartRect.width/2-promptRect.left-promptRect.width/2+'px');nudge.style.setProperty('--pk-target-y',heartRect.top+heartRect.height/2-promptRect.top-promptRect.height/2+'px');nudge.classList.add('is-hiding');setTimeout(()=>{nudge.hidden=true;nudge.classList.remove('is-hiding');if(!motionReduced.matches){burstConfetti();heart.classList.add('return-attention');setTimeout(()=>heart.classList.remove('return-attention'),800)}},motionReduced.matches?0:680)};
  const motionReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  heart.onclick=async()=>{hideNudge();if(navigator.share){try{await navigator.share({title:document.title,url:shortUrl});return}catch(error){if(error?.name==='AbortError')return}}panel.hidden=false;heart.setAttribute('aria-expanded','true')};
  root.querySelector('.pk-share-close').onclick=close;
  nudge.querySelector('.pk-share-nudge-action').onclick=()=>heart.click();
  nudge.querySelector('.pk-share-nudge-close').onclick=hideNudge;
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()});
  if(currentCode==='hm'&&!code){setTimeout(()=>{if(panel.hidden){nudge.hidden=false;setTimeout(hideNudge,3000)}},2000)}
  const controls=document.getElementById('controls');
  if(controls){const position=getComputedStyle(controls).position;if(position==='fixed'){const place=()=>root.style.bottom='calc('+(controls.getBoundingClientRect().height+12)+'px + env(safe-area-inset-bottom))';place();addEventListener('resize',place)}}
})();
