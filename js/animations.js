// Mouse parallax, custom cursor ring, glow, and project-card tilt.
(()=>{
 const root=document.documentElement, hero=document.querySelector('.hero'), title=document.querySelector('.motion-name'), art=document.querySelector('.hero-art'), mono=document.querySelector('.monogram');
 const lines=Array.from(title.children), media=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
 const ring=document.createElement('div');ring.className='pointer-ring';ring.setAttribute('aria-hidden','true');document.body.append(ring);
 const glow=document.createElement("div");glow.className="cursor-glow";glow.setAttribute("aria-hidden","true");document.body.prepend(glow);
 let tx=0,ty=0,x=0,y=0,px=0,py=0,cx=0,cy=0,frame=0,active=false,seen=false,card=null;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 function draw(){
  frame=0; if(!media.matches)return;
  x+=(tx-x)*.12;y+=(ty-y)*.12;cx+=(px-cx)*.24;cy+=(py-cy)*.24;
  const safeX=clamp((hero.getBoundingClientRect().left-8)/32,0,1);
  const layers=[{mx:17,my:12,rot:3},{mx:27,my:19,rot:5},{mx:11,my:8,rot:2}];
  lines.forEach((el,i)=>{const l=layers[i];el.style.transform=`translate3d(${(x*l.mx*safeX).toFixed(2)}px,${(y*l.my).toFixed(2)}px,0) rotate(${(x*l.rot*.32*safeX).toFixed(2)}deg) rotateY(${(x*l.rot*safeX).toFixed(2)}deg)`});
  art.style.transform=`perspective(1000px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg) translate3d(${(-x*5).toFixed(2)}px,${(-y*4).toFixed(2)}px,0)`;
  mono.style.transform=`translate3d(${(x*15).toFixed(2)}px,${(y*13).toFixed(2)}px,0)`;
  ring.style.transform=`translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
  glow.style.transform=ring.style.transform;
  if(Math.abs(tx-x)+Math.abs(ty-y)>.001||Math.abs(px-cx)+Math.abs(py-cy)>.15) schedule();
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function resetCard(){if(card){for(const p of ['--card-rx','--card-ry','--card-x','--card-py'])card.style.removeProperty(p);card=null}}
 function move(e){
  if(!media.matches||e.pointerType!=='mouse')return;
  const r=hero.getBoundingClientRect();const visible=r.bottom>0&&r.top<innerHeight;
  tx=visible?clamp(e.clientX/innerWidth*2-1,-1,1):0;ty=visible?clamp(e.clientY/innerHeight*2-1,-1,1):0;
  hero.style.setProperty('--light-x',`${e.clientX}px`);hero.style.setProperty('--light-y',`${e.clientY-r.top}px`);
  px=e.clientX;py=e.clientY;if(!seen){cx=px;cy=py;seen=true}active=true;ring.classList.add('visible');glow.classList.add('visible');
  ring.classList.toggle('is-link',!!e.target.closest('a,button,input,textarea'));
  const next=e.target.closest('.project');if(next!==card){resetCard();card=next}
  if(card){const b=card.getBoundingClientRect(),u=clamp((e.clientX-b.left)/b.width,0,1),v=clamp((e.clientY-b.top)/b.height,0,1);card.style.setProperty('--card-rx',`${(0.5-v)*7}deg`);card.style.setProperty('--card-ry',`${(u-0.5)*7}deg`);card.style.setProperty('--card-x',`${u*100}%`);card.style.setProperty('--card-py',`${v*100}%`)}
  schedule();
 }
 function leave(){active=false;tx=ty=0;ring.classList.remove('visible','is-link');glow.classList.remove('visible');seen=false;resetCard();schedule()}
 function sync(){root.classList.toggle('motion-enabled',media.matches);if(!media.matches){if(frame)cancelAnimationFrame(frame);frame=0;x=y=tx=ty=0;lines.forEach(el=>el.style.removeProperty('transform'));art.style.removeProperty('transform');mono.style.removeProperty('transform');ring.classList.remove('visible','is-link');glow.classList.remove('visible');resetCard();seen=false;active=false}}
 document.addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',leave);window.addEventListener('blur',leave);window.addEventListener('scroll',()=>{resetCard();const r=hero.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight){tx=ty=0;schedule()}},{passive:true});media.addEventListener('change',sync);sync();
})();

// V17: mobile scroll reveal, independent of mouse / hover support.
(() => {
  const root = document.documentElement;
  const narrow = matchMedia('(max-width: 767px)');
  const tablet = matchMedia('(max-width: 900px)');
  const touch = matchMedia('(pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = '.hero-copy > *, .hero .facts, main .section-head, .about-grid > .panel, .timeline > .job, .skills > .skillbox, .interpersonal-group, .filters, .projects > .project, .certs > .cert, .contact-grid > *, #work .wrap > a.btn';
  const pending = new Set();
  let enabled = false, frame = 0;
  function reveal() {
    frame = 0;
    if (!enabled) return;
    const cutoff = window.innerHeight * .88;
    for (const el of pending) {
      if (!el.isConnected) { pending.delete(el); continue; }
      // Reveal even if a fast scroll skips a block completely.
      if (el.getBoundingClientRect().top < cutoff || el.matches(':focus-within')) {
        el.classList.remove('reveal-pending'); pending.delete(el);
      }
    }
  }
  function schedule() { if (enabled && !frame) frame = requestAnimationFrame(reveal); }
  function register() {
    if (!enabled) return;
    document.querySelectorAll(selectors).forEach(el => {
      if (el.classList.contains('scroll-reveal')) return;
      el.classList.add('scroll-reveal');
      if (el.getBoundingClientRect().top >= window.innerHeight * .88) {
        el.classList.add('reveal-pending'); pending.add(el);
      }
    });
    schedule();
  }
  function reset() {
    const next = !reduced.matches && (narrow.matches || (tablet.matches && touch.matches));
    if (next === enabled) { register(); return; }
    enabled = next;
    root.classList.toggle('mobile-reveal', enabled);
    if (!enabled) {
      pending.clear();
      document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.remove('scroll-reveal','reveal-pending'));
    } else register();
  }
  [narrow, tablet, touch, reduced].forEach(m => {
    if (m.addEventListener) m.addEventListener('change', reset); else m.addListener(reset);
  });
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', reset, {passive:true});
  window.addEventListener('pageshow', schedule);
  document.addEventListener('focusin', schedule);
  const projects = document.getElementById('projects');
  if (projects && 'MutationObserver' in window) new MutationObserver(register).observe(projects, {childList:true});
  reset();
})();
