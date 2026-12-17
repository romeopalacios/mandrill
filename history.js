const viewer = document.querySelector('dialog');
const full = viewer.querySelector('a');
const caption = viewer.querySelector('[aria-live]');
const [closeButton, previous, next] = viewer.querySelectorAll('button');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let gallery, current;

function showImage(index) {
  current = (index + gallery.length) % gallery.length;
  const link = gallery[current];
  const photo = new Image();
  photo.alt = link.querySelector('img').alt;
  photo.src = link.href;
  full.href = link.href;
  full.replaceChildren(photo);
  caption.textContent = photo.alt;
  previous.hidden = next.hidden = gallery.length === 1;
  if (!viewer.open) viewer.showModal();
  photo.onload = () => {
    if (!reduced.matches) photo.animate([{opacity: .35}, {opacity: 1}], 250);
  };
  const preload = new Image();
  preload.src = gallery[(current + 1) % gallery.length].href;
}

for (const group of document.querySelectorAll('.member-strip, .posters, .prints')) {
  const links = group.querySelectorAll('a');
  links.forEach((link, index) => {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      gallery = links;
      showImage(index);
    };
  });
}
closeButton.onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
previous.onclick = () => showImage(current - 1);
next.onclick = () => showImage(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') previous.click();
  if (event.key === 'ArrowRight') next.click();
};

let start;
full.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
full.addEventListener('touchend', event => {
  if (!start || gallery.length < 2) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  start = null;
  if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
  event.preventDefault();
  showImage(current + (dx < 0 ? 1 : -1));
}, {passive:false});

const links = document.querySelectorAll('nav a');
function markSection() {
  const active = [...links].reverse().find(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * .4);
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', markSection, {passive:true});
markSection();
