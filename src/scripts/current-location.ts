function trackLocation(selector: string) {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(selector));
  // hashから＃を削除し、重複を除いた配列にする（PC、SPそれぞれのリンクを重複させない）
  const ids = [...new Set(links.map((link) => link.hash.slice(1)))];
  // 存在するDOM要素だけを取得し配列にする
  const sections = ids.flatMap((id) => {
    const section = document.getElementById(id);
    return section ? [section] : [];
  });
  if (!sections.length) return;

  // 保持するのは、アンカー移動直後に優先するリンク先。
  let preferredAnchor = window.location.hash;

  const update = () => {
    // 表示領域がページ最下部に到達したか判定（ページ末尾まで残り4px以内なら、最下部と判定）
    const atEnd = window.scrollY > 0
      && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    // 短いセクションはアンカー移動時にページ末尾で止まる場合がある。
    const anchorAtEnd = atEnd ? sections.find((section) => {
      if (`#${section.id}` !== preferredAnchor) return false;
      const { top, bottom } = section.getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight;
    }) : undefined;

    // 末尾では優先中のアンカー先か、最後のセクションを選ぶ。
    // 途中では画面上端から35％のラインで現在地を判定する。
    const activationLine = window.innerHeight * 0.35;
    const current = atEnd ? anchorAtEnd ?? sections.at(-1) : sections.findLast((section) =>
      section.getBoundingClientRect().top <= activationLine);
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

  // 末尾ではさらにスクロールしようとしても scroll が発生しない。
  const releaseAnchor = () => {
    if (!preferredAnchor) return;
    preferredAnchor = '';
    scheduleUpdate();
  };

  for (const link of links) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // 同じアンカーを選び直したときは hashchange が発生しない。
      preferredAnchor = link.hash;
      scheduleUpdate();
    });
  }

  window.addEventListener('wheel', (event) => {
    if (event.deltaY !== 0 && !event.ctrlKey && !event.shiftKey) releaseAnchor();
  }, { passive: true });

  let touchStart: { x: number; y: number } | undefined;
  window.addEventListener('touchstart', (event) => {
    const touch = event.touches[0];
    touchStart = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined;
  }, { passive: true });
  window.addEventListener('touchmove', (event) => {
    if (!touchStart || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const deltaX = Math.abs(touch.clientX - touchStart.x);
    const deltaY = Math.abs(touch.clientY - touchStart.y);
    if (deltaY >= 8 && deltaY > deltaX) releaseAnchor();
  }, { passive: true });

  const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.metaKey || !scrollKeys.has(event.key)) return;
    const target = event.target;
    if (target instanceof HTMLElement) {
      if (target.isContentEditable || target.closest('input, textarea, select')) return;
      if (event.key === ' ' && target.closest('button, summary')) return;
    }
    releaseAnchor();
  });

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', () => {
    preferredAnchor = window.location.hash;
    scheduleUpdate();
  });
  document.fonts.ready.then(scheduleUpdate);
  update();
}

trackLocation('[data-home-nav]');
