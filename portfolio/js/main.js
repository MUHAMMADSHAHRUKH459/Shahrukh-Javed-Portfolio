/* ============================================
   SHAHRUKH JAVED — PORTFOLIO
   main.js  —  Cursor · Preloader · Reveals · Transitions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. CUSTOM CURSOR ---- */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  if (dot && ring) {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
    });

    // Ring follows with slight lag
    function animateCursor() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    document.querySelectorAll('a, button, .btn, .work-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* ---- 2. PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const countEl  = preloader.querySelector('.pre-count');
    const fillEl   = preloader.querySelector('.pre-bar-fill');
    let count = 0;

    const interval = setInterval(() => {
      count += Math.floor(Math.random() * 8) + 3;
      if (count >= 100) { count = 100; clearInterval(interval); }
      if (countEl) countEl.textContent = count + '%';
      if (fillEl)  fillEl.style.width  = count + '%';
      if (count === 100) {
        setTimeout(() => {
          preloader.style.transition = 'opacity 0.6s ease';
          preloader.style.opacity = '0';
          setTimeout(() => {
            preloader.style.display = 'none';
            triggerPageReveal();
          }, 600);
        }, 300);
      }
    }, 50);
  } else {
    triggerPageReveal();
  }

  /* ---- 3. PAGE REVEAL (after preloader) ---- */
  function triggerPageReveal() {
    document.querySelectorAll('.hero-reveal').forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 120);
    });
  }

  /* ---- 4. SCROLL REVEAL (IntersectionObserver) ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .stagger');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ---- 5. PAGE TRANSITION LINKS ---- */
  const overlay = document.querySelector('.page-overlay');

  document.querySelectorAll('a[data-transition]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return;
      e.preventDefault();
      if (overlay) {
        overlay.classList.add('enter');
        setTimeout(() => {
          window.location.href = href;
        }, 500);
      } else {
        window.location.href = href;
      }
    });
  });

  // On page load, play leave animation
  if (overlay) {
    overlay.classList.add('leave');
    setTimeout(() => overlay.classList.remove('leave'), 600);
  }

  /* ---- 6. ACTIVE NAV LINK ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- 7. BACK TO TOP ---- */
  const backTop = document.querySelector('.back-top');
  if (backTop) {
    backTop.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- 8. NAVBAR SCROLL HIDE/SHOW ---- */
  let lastScroll = 0;
  const navbar = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll && current > 120) {
      if (navbar) navbar.style.transform = 'translateY(-100%)';
    } else {
      if (navbar) navbar.style.transform = 'translateY(0)';
    }
    lastScroll = current;
  });

  if (navbar) {
    navbar.style.transition = 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)';
  }

});