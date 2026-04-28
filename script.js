/* ============================================
   RAW NEWS — Interactive Script
   Blog Académico · Ética, Interculturalidad y Sustentabilidad
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Marquee — Duplicate text for seamless loop ---------- */
  const marqueeTrack = document.querySelector('.breaking-news__track');
  if (marqueeTrack) {
    const original = marqueeTrack.innerHTML;
    marqueeTrack.innerHTML = original + '  ★  ' + original + '  ★  ' + original;
  }

  /* ---------- 2. Scroll Reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach((el, i) => {
      el.style.setProperty('--i', i % 6);
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- 3. Back-to-top button ---------- */
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    }, { passive: true });

    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4. Active nav link highlight ---------- */
  const navLinks = document.querySelectorAll('.newspaper-nav a[href^="#"]');
  const sections = document.querySelectorAll('.article-section, .justification-section, .conclusions-section, .references-section');

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- 5. Smooth scroll for nav links ---------- */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- 6. Accordion (Justification cards) ---------- */
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isOpen = header.classList.contains('open');

      // Close all
      accordionHeaders.forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling.classList.remove('open');
        h.nextElementSibling.style.maxHeight = '0';
      });

      // Open clicked if it was closed
      if (!isOpen) {
        header.classList.add('open');
        body.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 7. Typewriter effect for hero tagline ---------- */
  const heroTag = document.querySelector('.hero-tag');
  if (heroTag) {
    const text = heroTag.textContent;
    heroTag.textContent = '';
    heroTag.style.visibility = 'visible';
    let i = 0;
    function typeChar() {
      if (i < text.length) {
        heroTag.textContent += text.charAt(i);
        i++;
        setTimeout(typeChar, 60);
      }
    }
    setTimeout(typeChar, 800);
  }

  /* ---------- 8. Random "ink stain" decorations ---------- */
  function addInkStains() {
    const articles = document.querySelectorAll('.article-section');
    articles.forEach((section, idx) => {
      if (idx % 2 === 0) {
        const stain = document.createElement('div');
        stain.style.cssText = `
          position: absolute;
          width: ${30 + Math.random() * 40}px;
          height: ${30 + Math.random() * 40}px;
          border-radius: 50% 40% 60% 45%;
          background: rgba(26,26,27,0.04);
          top: ${10 + Math.random() * 80}%;
          left: ${Math.random() * 90}%;
          pointer-events: none;
          z-index: 0;
        `;
        section.appendChild(stain);
      }
    });
  }
  addInkStains();

  /* ---------- 9. Dynamic date in header ---------- */
  const dateEl = document.getElementById('currentDate');
  if (dateEl) {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('es-MX', options).toUpperCase();
  }

  /* ---------- 10. Page transition on load ---------- */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});
