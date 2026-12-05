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

  const update = () => {
    // 表示領域がページ最下部に到達したか判定（ページ末尾まで残り4px以内なら、最下部と判定）
    const atEnd = window.scrollY > 0
      && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    // 短いセクションはアンカー移動時にページ末尾で止まる場合がある。
    const anchorAtEnd = atEnd ? sections.find((section) => {
      if (`#${section.id}` !== window.location.hash) return false;
      const { top, bottom } = section.getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight;
    }) : undefined;

    // ページ最下部では表示中のアンカー先を優先し、それ以外は最後のセクションを取得
    // それ以外なら、画面上端から35％以内に到達した最後のセクションを取得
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

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  document.fonts.ready.then(scheduleUpdate);
  update();
}

trackLocation('[data-home-nav]');
