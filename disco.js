(() => {
  const film = document.querySelector('#disco-video');
  const toggle = document.querySelector('#motion-toggle');
  if (!film || !toggle) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  film.muted = true;
  function sync() {
    const paused = film.paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.innerHTML = paused
      ? '<span class="motion-icon" aria-hidden="true">▶</span> Play disco'
      : '<span class="motion-icon" aria-hidden="true">❚❚</span> Pause disco';
  }
  function play() {
    film.play().then(sync).catch(sync);
  }
  toggle.addEventListener('click', () => film.paused ? play() : film.pause());
  film.addEventListener('playing', sync);
  film.addEventListener('pause', sync);
  film.addEventListener('error', () => { film.style.visibility = 'hidden'; toggle.hidden = true; });
  const onPreferenceChange = e => e.matches ? film.pause() : play();
  motion.addEventListener?.('change', onPreferenceChange);
  sync();
  if (!motion.matches) play();
})();
