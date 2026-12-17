const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close ×' : 'Menu ☰';
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const sections = [...document.querySelectorAll('section')];
function highlight() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).pop();
  for (const link of nav.links || nav.querySelectorAll('a')) {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', highlight, { passive: true });
highlight();

const scene = document.querySelector('.scene img');
const feature = document.querySelector('#feature');
const controls = document.querySelector('.controls');
const slides = [
  [0, scene.alt, 'Brooklyn, NY  •  Est. 1968', 'Mandrill', 'Explore the history', '#history'],
  [4, 'Neftali in profile', 'The 1976 photo shoot', 'Santiago', 'Meet the band', '#santiago'],
  [8, 'Neftali at the drums', 'Behind the drums  •  1978', 'Neftali', 'Read his story', '#neftali']
];
let index = 0;
controls.querySelectorAll('button').forEach((button, direction) => {
  button.onclick = () => {
    index = (index + (direction ? 1 : -1) + slides.length) % slides.length;
    const [file, alt, kicker, title, action, hash] = slides[index];
    scene.src = 'assets/archive/' + file + '.jpg';
    scene.alt = alt;
    feature.querySelector('small').textContent = kicker;
    feature.querySelector('h1').textContent = title;
    feature.querySelector('a').firstChild.textContent = action + ' ';
    feature.querySelector('a').href = hash;
    controls.querySelector('b').textContent = '0' + (index + 1);
    controls.style.setProperty('--progress', (index + 1) * 100 / slides.length + '%');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scene.animate([{opacity: .25}, {opacity: 1}], 550);
      feature.animate([{opacity: 0, transform:'translateY(12px)'}, {opacity: 1, transform:'none'}], 400);
    }
  };
});

const dialog = document.querySelector('dialog');
const preview = dialog.querySelector('img');
document.querySelectorAll('.photo').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    preview.src = link.href;
    preview.alt = link.querySelector('img')?.alt || 'Neftali’s Street artwork';
    dialog.showModal();
  };
});
dialog.onclick = event => {
  if (event.target !== preview) dialog.close();
};
const bookingForm = document.querySelector('#booking-form');
const bookingStatus = document.querySelector('#booking-status');

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  const fields = new FormData(bookingForm);
  const body = [
    'Hello, I would like to inquire about booking Mandrill.',
    '',
    'Name: ' + fields.get('name'),
    'Email: ' + fields.get('email'),
    'Proposed date: ' + (fields.get('date') || 'To be determined'),
    'Event location: ' + fields.get('location'),
    '',
    'Event details:',
    fields.get('details'),
  ].join('\r\n');

  bookingStatus.textContent = 'Review and send the draft in your email app. If it does not open, email agents@bookingentertainment.com.';
  window.location.href = 'mailto:agents@bookingentertainment.com?subject=Mandrill%20booking%20inquiry&body=' + encodeURIComponent(body);
});

bookingForm.hidden = false;
