document.addEventListener('DOMContentLoaded', () => {
  // SNOW
  const snowBox = document.getElementById('snow');
  if (snowBox) {
    const mobile = window.innerWidth <= 700;
    const n = mobile ? 30 : Math.min(55, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < n; i++) {
      const f = document.createElement('div');
      f.className = 'snowflake';
      const s = mobile ? Math.random() * 3.5 + 2 : Math.random() * 4.5 + 2;
      f.style.width = s + 'px';
      f.style.height = s + 'px';
      f.style.left = Math.random() * 100 + '%';
      f.style.animationDuration = (Math.random() * 8 + (mobile ? 9 : 7)) + 's';
      f.style.animationDelay = (Math.random() * 10) + 's';
      f.style.opacity = (Math.random() * 0.5 + 0.4).toFixed(2);
      snowBox.appendChild(f);
    }
  }

  // MUSIC — AudioCoffee Ambient Christmas
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  if (audio && btn) {
    audio.volume = 0.35;
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        if (audio.paused) {
          await audio.play();
          btn.classList.add('playing');
        } else {
          audio.pause();
          btn.classList.remove('playing');
        }
      } catch (err) {
        console.warn('Музыка: положите файл audiocoffee-ambient-christmas-174524.mp3 рядом с index.html', err);
        btn.classList.add('error');
        setTimeout(() => btn.classList.remove('error'), 1500);
      }
    });
    audio.addEventListener('ended', () => btn.classList.remove('playing'));
    audio.addEventListener('pause', () => { if (audio.currentTime && !audio.seeking) btn.classList.remove('playing'); });
    audio.addEventListener('play', () => btn.classList.add('playing'));
  }

  // NAV
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50), { passive: true });
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
  }
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));

  // GALLERY
  const track = document.getElementById('hTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (track && prevBtn && nextBtn) {
    const wrap = track.parentElement;
    let tx = 0;
    const step = () => { const it = track.querySelector('.h-item'); return it ? it.offsetWidth + 16 : 320; };
    const max = () => -(track.scrollWidth - wrap.offsetWidth + 24);
    const go = (a = true) => {
      track.style.transition = a ? 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)' : 'none';
      track.style.transform = 'translateX(' + tx + 'px)';
    };
    nextBtn.addEventListener('click', () => { tx = Math.max(tx - step(), max()); go(); });
    prevBtn.addEventListener('click', () => { tx = Math.min(tx + step(), 0); go(); });
    let down = false, sx = 0, st = 0;
    wrap.addEventListener('mousedown', e => { down = true; sx = e.pageX; st = tx; wrap.style.cursor = 'grabbing'; go(false); });
    window.addEventListener('mouseup', () => { if (!down) return; down = false; wrap.style.cursor = 'grab'; });
    window.addEventListener('mousemove', e => {
      if (!down) return; e.preventDefault();
      tx = Math.min(0, Math.max(st + e.pageX - sx, max())); go(false);
    });
    let tsx = 0, tst = 0;
    wrap.addEventListener('touchstart', e => { tsx = e.touches[0].clientX; tst = tx; go(false); }, { passive: true });
    wrap.addEventListener('touchmove', e => {
      tx = Math.min(0, Math.max(tst + e.touches[0].clientX - tsx, max())); go(false);
    }, { passive: true });
  }

  // LIGHTBOX
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  if (lb && lbImg) {
    const imgs = [...document.querySelectorAll('.h-item img, .grid-item img')];
    let idx = 0;
    const open = i => { idx = i; lbImg.src = imgs[idx].src; lb.classList.add('active'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('active'); document.body.style.overflow = ''; };
    const prev = () => { idx = (idx - 1 + imgs.length) % imgs.length; lbImg.src = imgs[idx].src; };
    const next = () => { idx = (idx + 1) % imgs.length; lbImg.src = imgs[idx].src; };
    imgs.forEach((img, i) => {
      const p = img.closest('.h-item, .grid-item');
      if (p) p.addEventListener('click', () => open(i));
    });
    document.querySelector('.lb-close')?.addEventListener('click', e => { e.stopPropagation(); close(); });
    document.querySelector('.lb-prev')?.addEventListener('click', e => { e.stopPropagation(); prev(); });
    document.querySelector('.lb-next')?.addEventListener('click', e => { e.stopPropagation(); next(); });
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });
  }
});
