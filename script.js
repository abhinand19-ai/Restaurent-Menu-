// ============================================
//   LEADGEN RESTAURANT v2 — script.js
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ==============================
     PRELOADER
  ============================== */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('done'), 1800);
  });

  /* ==============================
     CUSTOM CURSOR
  ============================== */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0, followX = 0, followY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followX += (mouseX - followX) * 0.1;
    followY += (mouseY - followY) * 0.1;
    follower.style.left = followX + 'px';
    follower.style.top  = followY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; follower.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; follower.style.opacity = '1'; });

  /* ==============================
     NAVBAR
  ============================== */
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    backTop.classList.toggle('visible', window.scrollY > 400);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ==============================
     HERO SLIDER
  ============================== */
  const slides   = document.querySelectorAll('.hero-slide');
  const dots     = document.querySelectorAll('.s-dot');
  const prevBtn  = document.getElementById('sliderPrev');
  const nextBtn  = document.getElementById('sliderNext');
  let current = 0, timer;

  function goTo(i) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startSlider() { timer = setInterval(() => goTo(current + 1), 6000); }
  function resetSlider()  { clearInterval(timer); startSlider(); }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetSlider(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetSlider(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetSlider(); }));
  startSlider();

  // Swipe support on hero
  let touchStartX = 0;
  document.querySelector('.hero').addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
  document.querySelector('.hero').addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetSlider(); }
  });

  /* ==============================
     SCROLL REVEAL
  ============================== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.style.getPropertyValue('--d') || '0s';
        setTimeout(() => el.classList.add('visible'), parseFloat(delay) * 1000);
        revealObs.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  /* ==============================
     MENU TABS
  ============================== */
  const tabs  = document.querySelectorAll('.m-tab');
  const items = document.querySelectorAll('.m-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;
      let delay = 0;
      items.forEach(item => {
        if (item.dataset.cat === cat) {
          item.hidden = false;
          item.style.animation = 'none';
          item.offsetHeight; // reflow
          item.style.animation = `fadeUp 0.35s ease-out ${delay}s forwards`;
          delay += 0.04;
        } else {
          item.hidden = true;
        }
      });
    });
  });

  // Init first tab items visible
  items.forEach((item, i) => {
    if (!item.hidden) {
      item.style.animation = `fadeUp 0.35s ease-out ${i * 0.04}s forwards`;
    }
  });

  /* ==============================
     GALLERY LIGHTBOX
  ============================== */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');
  const lbClose  = document.getElementById('lbClose');
  const lbPrev   = document.getElementById('lbPrev');
  const lbNext   = document.getElementById('lbNext');
  const gItems   = Array.from(document.querySelectorAll('.g-item'));
  let lbCurrent  = 0;

  function openLightbox(index) {
    lbCurrent = index;
    lbImg.src = gItems[index].dataset.src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function lbNavigate(dir) {
    lbCurrent = (lbCurrent + dir + gItems.length) % gItems.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = gItems[lbCurrent].dataset.src;
      lbImg.style.opacity = '1';
    }, 200);
  }

  gItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => lbNavigate(-1));
  lbNext.addEventListener('click', () => lbNavigate(1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  lbNavigate(-1);
    if (e.key === 'ArrowRight') lbNavigate(1);
  });

  /* ==============================
     BOOKING FORM
  ============================== */
  const bookSubmit  = document.getElementById('bookSubmit');
  const bookSuccess = document.getElementById('bookSuccess');

  if (bookSubmit) {
    bookSubmit.addEventListener('click', () => {
      const name  = document.getElementById('bName').value.trim();
      const email = document.getElementById('bEmail').value.trim();
      if (!name || !email) {
        shakeEl(document.querySelector('.booking-form'));
        return;
      }
      bookSubmit.textContent = 'Sending…';
      setTimeout(() => {
        document.querySelector('.booking-form').style.display = 'none';
        bookSuccess.style.display = 'block';
      }, 1200);
    });
  }

  function shakeEl(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'shake 0.4s ease';
    if (!document.getElementById('shakeKF')) {
      const s = document.createElement('style');
      s.id = 'shakeKF';
      s.textContent = '@keyframes shake { 0%,100%{transform:none} 20%{transform:translateX(-8px)} 60%{transform:translateX(8px)} }';
      document.head.appendChild(s);
    }
  }

  /* ==============================
     SMOOTH SCROLL with offset
  ============================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ==============================
     BACK TO TOP
  ============================== */
  const backTop = document.getElementById('backTop');
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ==============================
     PARALLAX on CTA bg (subtle)
  ============================== */
  const paraBg = document.querySelector('.cta-para-bg');
  if (paraBg) {
    window.addEventListener('scroll', () => {
      const rect = paraBg.parentElement.getBoundingClientRect();
      const offset = (window.innerHeight / 2 - rect.top) * 0.25;
      paraBg.style.transform = `translateY(${offset}px)`;
    });
  }

  /* ==============================
     TICKER pause on hover
  ============================== */
  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    tickerTrack.addEventListener('mouseenter', () => tickerTrack.style.animationPlayState = 'paused');
    tickerTrack.addEventListener('mouseleave', () => tickerTrack.style.animationPlayState = 'running');
  }

  /* ==============================
     ACTIVE NAV highlight on scroll
  ============================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active-link'));
        const match = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active-link');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => sectionObserver.observe(s));

});
