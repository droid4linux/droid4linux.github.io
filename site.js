const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const gallery = document.querySelector('.gallery');
const slides = gallery.querySelectorAll('.display img');
const caption = gallery.querySelector('.caption span');
const labels = ['Player Android', 'Gerenciador de instâncias', 'Mapeamento de teclas', 'Menu de energia', 'Instalador'];
let current = 0;
const dots = labels.map((label, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', label);
  button.addEventListener('click', () => showSlide(index));
  gallery.querySelector('.dots').append(button);
  return button;
});

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== current;
    if (i === current) dots[i].setAttribute('aria-current', 'true');
    else dots[i].removeAttribute('aria-current');
  });
  caption.textContent = labels[current];
}
showSlide(0);
gallery.querySelector('.prev').addEventListener('click', () => showSlide(current - 1));
gallery.querySelector('.next').addEventListener('click', () => showSlide(current + 1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
});

const dialog = document.querySelector('dialog');
function enlarge(image) {
  const full = dialog.querySelector('img');
  full.src = image.getAttribute('src');
  full.alt = image.alt;
  dialog.showModal();
}
gallery.querySelector('.screen').addEventListener('click', () => enlarge(slides[current]));
document.querySelector('.preview').addEventListener('click', () => enlarge(document.querySelector('.preview img')));
dialog.addEventListener('click', event => {
  if (!event.target.matches('img')) dialog.close();
});

const commands = document.querySelector('.terminal code');
const feedback = document.querySelector('.terminal span');
let timer;
document.querySelector('.terminal button').addEventListener('click', async () => {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(commands.textContent);
    feedback.textContent = 'Comandos copiados!';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(commands);
    feedback.textContent = 'Copie os comandos selecionados.';
  }
  timer = setTimeout(() => feedback.textContent = '', 3000);
});
