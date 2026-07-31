document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     LENIS SMOOTH SCROLL
  ========================================================= */
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* =========================================================
     CUSTOM CURSOR
  ========================================================= */
  const cursor = document.getElementById('cursor');
  if (window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' });
    });
    document.querySelectorAll('a, button, .sticky-note, .sketchbook, .tool-chip, input, textarea')
      .forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
      });
  }

  /* =========================================================
     LOADER
  ========================================================= */
  const loaderPath = document.getElementById('loaderPath');
  const loaderText = document.querySelector('.loader-text');
  const loaderPercent = document.getElementById('loaderPercent');
  const loader = document.getElementById('loader');
  const counter = { val: 0 };

  const loaderTl = gsap.timeline({
    onComplete: () => {
      gsap.to(loader, {
        opacity: 0, duration: 0.6, ease: 'power2.inOut',
        onComplete: () => { loader.style.display = 'none'; playHero(); }
      });
    }
  });

  loaderTl
    .to(loaderPath, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' })
    .to(loaderText, { opacity: 1, duration: 0.4 }, '-=0.6')
    .to(counter, {
      val: 100, duration: 1.6, ease: 'power1.inOut',
      onUpdate: () => { loaderPercent.textContent = Math.round(counter.val) + '%'; }
    }, 0)
    .to({}, { duration: 0.3 }); // small hold

  /* =========================================================
     HERO ENTRANCE (runs after loader)
  ========================================================= */
  function playHero() {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .to('.draw-path', { strokeDashoffset: 0, duration: 1.8, stagger: 0.06, ease: 'power1.inOut' })
      .to('#heroLine1', { opacity: 1, y: 0, duration: 0.5 }, '-=1')
      .to('#heroLine2', { opacity: 1, duration: 0.6 }, '-=0.2')
      .to('#heroRole', { opacity: 1, duration: 0.5 }, '-=0.1')
      .to('#heroSub', { opacity: 1, duration: 0.5 }, '-=0.2')
      .to('#heroActions', { opacity: 1, duration: 0.5 }, '-=0.2')
      .to('#heroSocials', { opacity: 1, duration: 0.5 }, '-=0.2')
      .fromTo('.doodle', { opacity: 0, scale: 0.6 }, { opacity: 0.8, scale: 1, duration: 0.6, stagger: 0.1 }, '-=0.8');

    // ambient floating doodles
    gsap.to('.star-1', { y: -14, x: 6, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.star-2', { y: 12, x: -8, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.plane', { y: -10, rotate: 8, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.arrow-1', { y: 8, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }

  /* =========================================================
     NAV — mobile toggle + scroll shadow
  ========================================================= */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      nav.style.boxShadow = self.scroll() > 80 ? '0 8px 24px rgba(0,0,0,.4)' : 'none';
    }
  });

  /* =========================================================
     GENERIC REVEAL-UP ELEMENTS
  ========================================================= */
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  /* =========================================================
     ABOUT — timeline items stagger
  ========================================================= */
  gsap.utils.toArray('.timeline-item').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });
  gsap.utils.toArray('.hand-arrow path').forEach((p) => {
    const len = p.getTotalLength ? p.getTotalLength() : 150;
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(p, {
      strokeDashoffset: 0, duration: 1, ease: 'power1.inOut',
      scrollTrigger: { trigger: p, start: 'top 90%' }
    });
  });

  /* =========================================================
     JOURNEY — road draws in with scroll, milestones reveal
  ========================================================= */
  gsap.to('#roadPathLine', {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.journey', start: 'top 70%', end: 'bottom bottom', scrub: 1 }
  });

  gsap.utils.toArray('.milestone').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 40, x: i % 2 === 0 ? -20 : 20 }, {
      opacity: 1, y: 0, x: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  /* =========================================================
     SKILLS — sticky notes pop in
  ========================================================= */
  gsap.utils.toArray('.sticky-note').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, scale: 0.7, rotate: 0 }, {
      opacity: 1, scale: 1, duration: 0.5, delay: (i % 5) * 0.05, ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.notes-grid', start: 'top 85%' }
    });
  });

  /* =========================================================
     PROJECTS — sketchbooks rise in
  ========================================================= */
  gsap.utils.toArray('.sketchbook').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 60 }, {
      opacity: 1, y: 0, duration: 0.7, delay: i * 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: '.project-desk', start: 'top 80%' }
    });
  });

  /* =========================================================
     SERVICES — pinned notes drop in
  ========================================================= */
  gsap.utils.toArray('.pin-note').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: -30 }, {
      opacity: 1, y: 0, duration: 0.6, delay: (i % 4) * 0.08, ease: 'bounce.out',
      scrollTrigger: { trigger: '.pin-board', start: 'top 85%' }
    });
  });

  /* =========================================================
     TOOLS — chips fade/float in
  ========================================================= */
  gsap.utils.toArray('.tool-chip').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, scale: 0.6 }, {
      opacity: 1, scale: 1, duration: 0.5, delay: i * 0.06, ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.tool-bench', start: 'top 85%' }
    });
  });

  /* =========================================================
     ACHIEVEMENTS — counters + badges
  ========================================================= */
  document.querySelectorAll('.count').forEach((el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target, duration: 1.4, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.val); }
        });
      }
    });
  });

  gsap.utils.toArray('.badge-frame').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: '.badge-frames', start: 'top 88%' }
    });
  });

  /* =========================================================
     CONTACT — envelope opens, letter unfolds
  ========================================================= */
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');

  ScrollTrigger.create({
    trigger: '.contact', start: 'top 65%', once: true,
    onEnter: () => {
      envelope.classList.add('open');
      gsap.to(letter, { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power2.out' });
    }
  });

  /* =========================================================
     CONTACT FORM
  ========================================================= */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const message = document.getElementById('cMessage').value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field before sending.';
      status.classList.add('error');
      return;
    }

    status.classList.remove('error');
    const btn = form.querySelector('button');
    gsap.to(btn, {
      x: 400, y: -120, rotate: 20, opacity: 0, duration: 0.9, ease: 'power2.in',
      onComplete: () => {
        gsap.set(btn, { clearProps: 'all' });
        status.textContent = `Thanks, ${name} — your message is flying to me now.`;
        form.reset();
      }
    });

    // NOTE: front-end only. Wire this up to a real backend / form
    // service (e.g. Formspree) or email API to actually receive messages.
  });

  /* =========================================================
     FOOTER YEAR
  ========================================================= */
  document.getElementById('year').textContent = new Date().getFullYear();

  ScrollTrigger.refresh();
});