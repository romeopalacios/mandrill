const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');

function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

const gallery = document.querySelector('#video-gallery');
const videoControls = document.querySelector('.video-controls');
const cards = gallery.querySelectorAll('.video-card');

if (cards.length > 1) {
  videoControls.hidden = false;
  videoControls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      const cardStep = cards[1].offsetLeft - cards[0].offsetLeft;
      gallery.scrollBy({ left: Number(button.dataset.videoDirection) * cardStep });
    });
  });
}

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
