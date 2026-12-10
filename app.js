(() => {
  const lb = document.getElementById('lb');
  const img = lb.querySelector('img');
  const stage = lb.querySelector('.lb-stage');
  const count = lb.querySelector('.lb-count');
  let figs = [], i = 0;

  // the name fills the width on one line, whatever the font metrics
  const name = document.getElementById('name');
  function fitName() {
    name.style.fontSize = '';
    let box = name.parentElement;
    if (getComputedStyle(box).display === 'contents') box = box.parentElement;
    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const fs = parseFloat(getComputedStyle(name).fontSize);
    const w = name.getBoundingClientRect().width;
    if (w > 0) name.style.fontSize = (fs * avail / w * 0.995) + 'px';
  }
  fitName();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitName);
  addEventListener('resize', fitName);

  // top bar shows once the big name is out of view
  const top = document.getElementById('top');
  new IntersectionObserver(([e]) => top.classList.toggle('show', !e.isIntersecting)).observe(name);

  // lightbox over the figures that are currently visible (desktop or mobile layout)
  const visible = () => [...document.querySelectorAll('main figure')].filter(f => f.offsetParent !== null);
  function show(n) {
    i = (n + figs.length) % figs.length;
    const f = figs[i], src = f.querySelector('img');
    const w = src.naturalWidth || +src.getAttribute('width');
    const h = src.naturalHeight || +src.getAttribute('height');
    const wide = f.matches('.board');
    lb.classList.toggle('is-wide', wide);
    lb.classList.toggle('is-long', !wide && (h / w > 2 || f.matches('.webw,.phone')));
    img.src = src.src;
    img.alt = src.alt;
    count.textContent = `${i + 1} / ${figs.length}`;
    stage.scrollTop = 0; stage.scrollLeft = 0;
  }
  function open(f) { figs = visible(); show(figs.indexOf(f)); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; document.body.style.overflow = ''; }

  document.querySelectorAll('main figure').forEach(f => f.addEventListener('click', () => open(f)));
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = () => show(i - 1);
  lb.querySelector('.lb-next').onclick = () => show(i + 1);
  stage.addEventListener('click', e => { if (e.target === stage) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(i + 1);
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  // swipe in the lightbox (not on wide boards, which scroll sideways)
  let sx = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx === null || lb.classList.contains('is-wide')) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });

  // "Vezi mai mult": reveal the remaining rows of a group (both layouts)
  document.querySelectorAll('.more-btn').forEach(btn => {
    const g = btn.closest('.g');
    btn.addEventListener('click', () => {
      const hidden = g.querySelectorAll('.more-rows');
      const opening = hidden[0].hidden;
      hidden.forEach(h => { h.hidden = !opening; });
      btn.textContent = opening ? btn.dataset.less : btn.dataset.more;
      btn.setAttribute('aria-expanded', String(opening));
      if (!opening) g.scrollIntoView({ block: 'start' });
    });
  });
})();
