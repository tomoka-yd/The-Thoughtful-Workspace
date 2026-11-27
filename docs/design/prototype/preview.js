const drawer = document.querySelector('dialog');
if (drawer) {
  const menu = document.querySelector('#menu');
  const openDrawer = () => drawer.showModal();
  menu.addEventListener('click', openDrawer);
  drawer.querySelector('#close').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (event) => {
    const bounds = drawer.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if ((event.target === drawer && outside) || event.target.closest('a')) drawer.close();
  });
  matchMedia('(min-width: 960px)').addEventListener('change', (event) => {
    if (event.matches && drawer.open) drawer.close();
  });
  if (document.querySelector('[data-open-drawer]') && matchMedia('(max-width: 959px)').matches) openDrawer();
}
const localNav = [...document.querySelectorAll('.nav a[href^="#"], .toc a[href^="#"]')];
if (localNav.length) {
  const sections = [...new Set(localNav.map((link) => link.hash))].map((hash) => document.querySelector(hash));
  const updateCurrent = () => {
    const visible = sections.filter((section) => section.getBoundingClientRect().top <= 125);
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const current = (atEnd ? sections.at(-1) : visible.at(-1)) || sections[0];
    for (const link of localNav) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', updateCurrent, {passive:true});
  updateCurrent();
}
