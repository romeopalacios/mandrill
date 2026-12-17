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
