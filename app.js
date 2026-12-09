(() => {
  const figs = [...document.querySelectorAll('main figure')];
  const lb = document.getElementById('lb');
  const img = lb.querySelector('img');
  const stage = lb.querySelector('.lb-stage');
  const count = lb.querySelector('.lb-count');
  let i = 0;

  function show(n) {
    i = (n + figs.length) % figs.length;
    const src = figs[i].querySelector('img');
    const w = src.naturalWidth || +src.getAttribute('width');
    const h = src.naturalHeight || +src.getAttribute('height');
    const wide = figs[i].matches('.strip');
    const long = !wide && (h / w > 2 || figs[i].matches('.webw,.phone'));
    lb.classList.toggle('is-long', long);
    lb.classList.toggle('is-wide', wide);
    img.src = src.src;
    img.alt = src.alt;
    count.textContent = `${i + 1} / ${figs.length}`;
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }
  function open(n) { show(n); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; document.body.style.overflow = ''; }

  figs.forEach((f, n) => f.addEventListener('click', () => open(n)));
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
})();
