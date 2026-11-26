for (const reel of document.querySelectorAll('.reel')) {
  const buttons = [...reel.querySelectorAll('.film button')];
  const link = reel.querySelector('.shot');
  const photo = link.querySelector('img');
  const caption = reel.querySelector('.legend strong');
  const counter = reel.querySelector('.legend span');
  let index = 0;
  let viewer;
  function select(position) {
    index = (position + buttons.length) % buttons.length;
    const active = buttons[index];
    photo.src = active.querySelector('img').src;
    photo.alt = caption.textContent = active.dataset.title;
    counter.textContent = String(index + 1).padStart(2,'0') + ' / ' + String(buttons.length).padStart(2,'0');
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    if (reel.dataset.place==='detail') link.href=photo.src;
    if (viewer?.open) {
      viewer.querySelector('img').src=photo.src;
      viewer.querySelector('img').alt=photo.alt;
      viewer.querySelector('span').textContent=caption.textContent+' · '+counter.textContent;
    }
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
  if (reel.dataset.place!=='detail') continue;
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
    event.preventDefault();
    if(!viewer){
      viewer=document.createElement('dialog');
      viewer.className='viewer';
      viewer.setAttribute('aria-label','项目大图');
      viewer.innerHTML='<img alt=""><nav><button type="button">上一张</button><span aria-live="polite"></span><button type="button">下一张</button><button type="button">关闭</button></nav>';
      document.body.append(viewer);
      const [prev,next,close]=viewer.querySelectorAll('button');
      prev.onclick=()=>select(index-1);next.onclick=()=>select(index+1);close.onclick=()=>viewer.close();
      viewer.onkeydown=e=>{if(e.key==='ArrowLeft')select(index-1);if(e.key==='ArrowRight')select(index+1)};
    }
    viewer.showModal();select(index);
  });
}
