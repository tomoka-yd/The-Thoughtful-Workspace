function trackLocation(selector: string) {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(selector));
  const ids = [...new Set(links.map((link) => link.hash.slice(1)))];
  const sections = ids.flatMap((id) => {
    const section = document.getElementById(id);
    return section ? [section] : [];
  });
  if (!sections.length) return;

  const update = () => {
    const atEnd = window.scrollY > 0
      && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const current = atEnd ? sections.at(-1) : sections.findLast((section) =>
      section.getBoundingClientRect().top <= 125);
    for (const link of links) {
      if (link.hash === `#${(current ?? sections[0]).id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  let frame = 0;
  const scheduleUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  document.fonts.ready.then(scheduleUpdate);
  update();
}

trackLocation('[data-home-nav]');
trackLocation('[data-toc-link]');
