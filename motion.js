(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const live = new Set();
  function play(element, frames, duration, delay=0) {
    if(reduced.matches) return;
    const animation=element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.72,.22,1)'});
    live.add(animation);
    animation.finished.then(()=>live.delete(animation),()=>live.delete(animation));
    return animation;
  }
  const rise=[{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}];
  const land=[{opacity:0,translate:'0 22px',scale:'.88',rotate:'-6deg'},{opacity:1,scale:'1.035',rotate:'1deg',offset:.75},{opacity:1,translate:'0 0',scale:'1',rotate:'0deg'}];
  const hero=document.querySelector('.hero');
  if ((!location.hash || location.hash==='#home') && scrollY<60) {
    const note=document.createElement('span');
    note.className='greeting';note.textContent='嗨，找到我啦！';note.setAttribute('aria-hidden','true');
    hero.append(note);
    const intro=play(note,[{opacity:0,scale:'.8',rotate:'-7deg'},{opacity:1,scale:'1',rotate:'-3deg',offset:.25},{opacity:1,offset:.66},{opacity:0,transform:'translateY(-20px)',rotate:'3deg'}],720);
    intro.finished.then(()=>note.remove(),()=>note.remove());
    [...hero.children].filter(el=>el!==note&&!el.classList.contains('selection')).forEach((el,i)=>play(el,el.classList.contains('name')?land:rise,520,580+i*54));
    hero.querySelectorAll('.label').forEach((el,i)=>play(el,land,500,810+i*90));
    play(hero.querySelector('.floret'),[{rotate:'-100deg',scale:'.5'},{rotate:'0deg',scale:'1'}],650,890);
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      observer.unobserve(target);
      let elements,frames=rise;
      if(target.matches('.about'))elements=target.querySelectorAll('.portrait,.bio .hand,.bio h2,.bio p,.stickers li');
      else if(target.matches('.worktitle'))elements=target.children;
      else if(target.matches('.folder'))elements=target.querySelectorAll('.copy,.mount,.reel');
      else {elements=target.querySelectorAll('.smile,.download-card');play(target.querySelector('.ribbon-strip'),[{translate:'6% 0'},{translate:'-2% 0'},{translate:'0 0'}],1000);}
      [...elements].forEach((el,i)=>{
        if(el.matches('.smile')) play(el,[{opacity:0,translate:'-90px 0',rotate:'-145deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],850);
        else play(el,el.matches('.stickers li,.portrait,.download-card,.reel,.mount')?land:frames,560,Math.min(i*68,450));
      });
    }
  },{threshold:.06});
  document.querySelectorAll('.about,.worktitle,.folder,.signoff').forEach(el=>observer.observe(el));
  reduced.addEventListener('change',()=>{if(reduced.matches){observer.disconnect();for(const animation of live)animation.cancel();}});
})();

