const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
document.querySelector('#calculate').addEventListener('click', () => {
  const material = Math.max(0, Number(document.querySelector('#material').value) || 0);
  const hours = Math.max(0, Number(document.querySelector('#hours').value) || 0);
  const hourly = Math.max(0, Number(document.querySelector('#hourly').value) || 0);
  const profit = Math.max(0, Number(document.querySelector('#profit').value) || 0);
  const base = material + hours * hourly;
  const suggested = base * (1 + profit / 100);
  document.querySelector('#price').textContent = money(suggested);
});

document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email').value;
  document.querySelector('#form-message').textContent = `Obrigada! ${email} foi incluído nesta demonstração.`;
  event.target.reset();
});
