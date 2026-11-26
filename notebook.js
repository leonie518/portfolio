const hero = document.querySelector('.hero');
const nameplate = hero.querySelector('.name');
const selection = hero.querySelector('.selection');
let origin = null;
function clearSelection() {
  origin = null;
  selection.hidden = true;
}
function showSelection(event) {
  if (event.pointerType !== 'mouse') return;
  const box = hero.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  const size = Math.min(box.width * .15, 175);
  const left = origin ? Math.min(origin.x, x) : x - size / 2;
  const top = origin ? Math.min(origin.y, y) : y - size / 2;
  const width = origin ? Math.abs(x - origin.x) : size;
  const height = origin ? Math.abs(y - origin.y) : size;
  Object.assign(selection.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
  selection.hidden = false;
}
nameplate.addEventListener('pointerenter', showSelection);
nameplate.addEventListener('pointermove', showSelection);
nameplate.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  const box = hero.getBoundingClientRect();
  origin = {x:event.clientX-box.left, y:event.clientY-box.top};
  showSelection(event);
});
nameplate.addEventListener('pointerup', event => {origin=null;showSelection(event)});
nameplate.addEventListener('pointerleave', clearSelection);
nameplate.addEventListener('pointercancel', clearSelection);
window.addEventListener('blur', clearSelection);
window.addEventListener('scroll', clearSelection, {passive:true});
const links=[...document.querySelectorAll('header nav a')];
const sections=links.map(link=>document.querySelector(link.hash));
function updateNav(){
  const current=sections.filter(section=>section.getBoundingClientRect().top<innerHeight*.45).at(-1)||sections[0];
  for(const link of links){
    if(link.hash==='#'+current.id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();

