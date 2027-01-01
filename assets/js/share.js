/* Site share links: keep these codes stable once published. */
(() => {
  const pages = {
    hm:'/', q0:'/qindex.html', p5:'/pahada-quiz.html', p1:'/pahada-quiz-1.html',
    ir:'/index_rectified.html', i1:'/index-1.html', rv:'/ideakdc_reflection_video_10mcq_sound.html',
    cp:'/c9-pythagoras.html', cs:'/c6-sst.html', ba:'/battle-admin.html',
    pg:'/9th/maths/pythagoras-basics/', sc:'/6th/sst/indian-states-capitals/',
    rl:'/10th/science/chapter10/reflection-of-light/', qe:'/10th/maths/quadratic-equations/'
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
  const currentCode = Object.keys(pages).find(key => pages[key] === currentPath);
  const shortUrl = currentCode ? location.origin + (currentCode === 'hm' ? '/' : '/?s=' + currentCode) : location.href.split('#')[0];

  const style = document.createElement('style');
  style.textContent = `
    .pk-share-root{position:fixed;right:clamp(12px,2.5vw,28px);bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;font-family:Arial,sans-serif;line-height:1.35}
    .pk-share-heart{position:relative;width:104px;height:98px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 15px rgba(91,13,47,.35));transition:transform .22s ease,filter .22s ease}
    .pk-share-heart:hover{transform:translateY(-3px) scale(1.06);filter:drop-shadow(0 11px 20px rgba(91,13,47,.45))}
    .pk-share-heart:active{transform:scale(.96)}.pk-share-heart:focus-visible,.pk-share-action:focus-visible,.pk-share-close:focus-visible{outline:3px solid #ffd86c;outline-offset:3px}
    .pk-share-heart svg{display:block;width:100%;height:100%}.pk-share-heart span{position:absolute;left:0;right:0;top:39px;text-align:center;color:#fff;font-size:18px;font-weight:800;letter-spacing:.3px;text-shadow:0 1px 2px rgba(66,0,26,.5)}
    .pk-share-panel{position:absolute;right:0;bottom:calc(100% + 9px);width:min(320px,calc(100vw - 24px));padding:16px;border:1px solid #ecd6df;border-radius:19px;background:#fff;color:#2e2431;box-shadow:0 18px 50px rgba(24,22,42,.25);animation:pk-share-pop .3s cubic-bezier(.2,.9,.3,1.15) both}
    .pk-share-panel[hidden],.pk-share-nudge[hidden]{display:none}.pk-share-panel h2{font-size:18px;margin:0 28px 3px 0;color:#321d2a}.pk-share-panel p{font-size:12px;margin:0 0 12px;color:#665763}
    .pk-share-close{position:absolute;right:12px;top:10px;border:0;border-radius:50%;background:#f5edf0;color:#483841;width:29px;height:29px;font-size:19px;line-height:1;cursor:pointer}
    .pk-share-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pk-share-action{display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:41px;padding:8px;border:1px solid #e7d7de;border-radius:10px;background:#fdf9fb;color:#362633;font:700 13px Arial,sans-serif;cursor:pointer}.pk-share-action:hover{background:#fff0f5;border-color:#dc8eaa}
    .pk-share-link{display:block;margin-top:11px;padding:9px 11px;border:1px solid #ebdce2;border-radius:9px;background:#faf5f7;color:#64485a;font:12px Arial,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pk-share-status{min-height:16px;margin-top:7px;color:#17623f;font-size:12px;font-weight:700}
    .pk-share-nudge{position:absolute;right:0;bottom:calc(100% + 8px);width:205px;padding:11px 34px 11px 13px;border-radius:14px;background:#fff;color:#392531;box-shadow:0 11px 35px rgba(31,20,33,.2);font-size:13px;font-weight:700;animation:pk-share-pop .35s cubic-bezier(.2,.9,.3,1.15) both}.pk-share-nudge button{position:absolute;right:7px;top:5px;border:0;background:none;font-size:18px;color:#665763;cursor:pointer}
    @keyframes pk-share-pop{from{opacity:0;transform:translateY(12px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
    @media(prefers-reduced-motion:reduce){.pk-share-heart,.pk-share-panel,.pk-share-nudge{animation:none;transition:none}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');root.className='pk-share-root';
  root.innerHTML = '<button class="pk-share-heart" type="button" aria-label="Share this page" aria-expanded="false"><svg viewBox="0 0 104 98" aria-hidden="true" focusable="false"><defs><linearGradient id="pk-heart-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff5e84"/><stop offset="1" stop-color="#bd1853"/></linearGradient></defs><path d="M52 91C46 86 8 56 5 32 2 13 16 4 30 5c10 0 17 6 22 14C57 11 64 5 74 5c14-1 28 8 25 27-3 24-41 54-47 59Z" fill="url(#pk-heart-gradient)" stroke="#fff" stroke-width="2"/></svg><span>share</span></button><div class="pk-share-nudge" hidden>Share this page with a friend<button type="button" aria-label="Close share tip">×</button></div><section class="pk-share-panel" role="dialog" aria-label="Share this page" hidden><button class="pk-share-close" type="button" aria-label="Close share options">×</button><h2>Share this page</h2><p>Send a short link to this exact page.</p><div class="pk-share-actions"></div><span class="pk-share-link"></span><div class="pk-share-status" role="status"></div></section>';
  document.body.appendChild(root);
  const heart=root.querySelector('.pk-share-heart'),panel=root.querySelector('.pk-share-panel'),nudge=root.querySelector('.pk-share-nudge'),actions=root.querySelector('.pk-share-actions'),status=root.querySelector('.pk-share-status');
  root.querySelector('.pk-share-link').textContent=shortUrl;
  const encoded=encodeURIComponent(shortUrl),message=encodeURIComponent(document.title+' '+shortUrl);
  const action=(label,href)=>{const link=document.createElement('a');link.className='pk-share-action';link.textContent=label;link.href=href;if(href.startsWith('https:')){link.target='_blank';link.rel='noopener noreferrer'}actions.appendChild(link)};
  action('WhatsApp','https://wa.me/?text='+message);
  action('Facebook','https://www.facebook.com/sharer/sharer.php?u='+encoded);
  action('Text message','sms:?body='+message);
  const copy=document.createElement('button');copy.type='button';copy.className='pk-share-action';copy.textContent='Copy link';actions.appendChild(copy);
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(shortUrl)}catch{const box=document.createElement('textarea');box.value=shortUrl;document.body.appendChild(box);box.select();document.execCommand('copy');box.remove()}status.textContent='Short link copied';};
  if(navigator.share){const native=document.createElement('button');native.type='button';native.className='pk-share-action';native.textContent='More options';native.onclick=()=>navigator.share({title:document.title,url:shortUrl}).catch(()=>{});actions.appendChild(native)}
  const close=()=>{panel.hidden=true;heart.setAttribute('aria-expanded','false')};
  const hideNudge=()=>{nudge.hidden=true};
  heart.onclick=()=>{hideNudge();panel.hidden=!panel.hidden;heart.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)copy.focus()};
  root.querySelector('.pk-share-close').onclick=close;
  nudge.querySelector('button').onclick=hideNudge;
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()});
  if(currentCode==='hm'&&!code){setTimeout(()=>{if(panel.hidden){nudge.hidden=false;setTimeout(hideNudge,2000)}},2000)}
  const controls=document.getElementById('controls');
  if(controls){const position=getComputedStyle(controls).position;if(position==='fixed'){const place=()=>root.style.bottom='calc('+(controls.getBoundingClientRect().height+12)+'px + env(safe-area-inset-bottom))';place();addEventListener('resize',place)}}
})();
