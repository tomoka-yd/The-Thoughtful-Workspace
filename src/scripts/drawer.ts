const drawer = document.querySelector<HTMLDialogElement>('#mobile-drawer');
const trigger = document.querySelector<HTMLButtonElement>('#menu');
const closeButton = document.querySelector<HTMLButtonElement>('#close-menu');

if (drawer && trigger && closeButton) {
  const desktop = matchMedia('(min-width: 960px)');
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    drawer.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>('a');
    const bounds = drawer.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX >= bounds.right
      || event.clientY < bounds.top || event.clientY >= bounds.bottom;

    if (target === drawer && outside) drawer.close();
    if (link) {
      drawer.close();
      if (link.getAttribute('href')?.startsWith('#')) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
    }
  });

  drawer.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    // dialog が復帰先を管理する。外部クリックなどで body に残った場合も補う。
    if (!desktop.matches && document.activeElement === document.body) trigger.focus();
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches && drawer.open) drawer.close();
  });
}
