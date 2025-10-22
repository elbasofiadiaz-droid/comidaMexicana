const btnMenu = document.getElementById('btnMenu');
const menu = document.getElementById('menu');

btnMenu?.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
});
