document.addEventListener('DOMContentLoaded', () => {

const glow = document.getElementById('cursorGlow');

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;

  if (glow) {
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
  }

  requestAnimationFrame(animateCursor);
}

animateCursor();

/* Hide on touch devices */
document.addEventListener('touchstart', () => {
  if (glow) glow.style.display = 'none';
}, { once: true });


  /* ──────────────────────────────────────────
     2. SCROLL REVEAL (Intersection Observer)
  ─────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal so it stays visible
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     3. NAVBAR: scrolled class + active link
  ─────────────────────────────────────────── */
  const nav        = document.getElementById('mainNav');
  const navLinks   = document.querySelectorAll('.nav-link[href^="#"]');
  const sections   = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;

    // Scrolled class for translucent navbar
    if (scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Back-to-top visibility
    const btt = document.getElementById('backToTop');
    if (btt) {
      if (scrollY > 400) {
        btt.classList.add('visible');
      } else {
        btt.classList.remove('visible');
      }
    }

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on page load


  /* ──────────────────────────────────────────
     4. SMOOTH SCROLL for anchor links
  ─────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      // Close mobile nav if open
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }

      // Scroll to target
      const offset = 80; // height of fixed nav
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ──────────────────────────────────────────
     5. BACK TO TOP button
  ─────────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ──────────────────────────────────────────
     6. CONTACT FORM — basic send feedback
  ─────────────────────────────────────────── */
  const sendBtn = document.querySelector('.contact-card .btn-primary-custom');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const name  = document.getElementById('contactName')?.value.trim();
      const email = document.getElementById('contactEmail')?.value.trim();
      const msg   = document.getElementById('contactMsg')?.value.trim();

      if (!name || !email || !msg) {
        showToast('Please fill in all fields.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // Simulate send
      sendBtn.textContent = 'Sending…';
      sendBtn.style.opacity = '0.7';
      setTimeout(() => {
        sendBtn.innerHTML = 'Message Sent <i class="bi bi-check-circle"></i>';
        sendBtn.style.opacity = '1';
        sendBtn.style.background = '#4caf50';
        showToast('Message sent! I\'ll be in touch soon.', 'success');

        // Reset after 3s
        setTimeout(() => {
          sendBtn.innerHTML = 'Send Message <i class="bi bi-send"></i>';
          sendBtn.style.background = '';
          document.getElementById('contactName').value  = '';
          document.getElementById('contactEmail').value = '';
          document.getElementById('contactMsg').value   = '';
        }, 3000);
      }, 1200);
    });
  }


  /* ──────────────────────────────────────────
     HELPER: Toast notification
  ─────────────────────────────────────────── */
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `portfolio-toast ${type}`;
    toast.textContent = message;

    Object.assign(toast.style, {
      position:      'fixed',
      bottom:        '2rem',
      left:          '50%',
      transform:     'translateX(-50%) translateY(20px)',
      background:    type === 'success' ? '#2d6a4f' : '#7b2d2d',
      color:         '#fff',
      padding:       '0.75rem 1.5rem',
      borderRadius:  '4px',
      fontSize:      '0.82rem',
      fontFamily:    'Poppins, sans-serif',
      fontWeight:    '400',
      letterSpacing: '0.03em',
      zIndex:        '9999',
      opacity:       '0',
      transition:    'opacity 0.35s ease, transform 0.35s ease',
      boxShadow:     '0 4px 20px rgba(0,0,0,0.3)',
      whiteSpace:    'nowrap'
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }


  /* ──────────────────────────────────────────
     7. SKILL TAGS — staggered entrance
  ─────────────────────────────────────────── */
  document.querySelectorAll('.skill-category').forEach(card => {
    const tags = card.querySelectorAll('.skill-tag');
    tags.forEach((tag, i) => {
      tag.style.opacity   = '0';
      tag.style.transform = 'translateY(8px)';
      tag.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
    });

    const tagObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const innerTags = entry.target.querySelectorAll('.skill-tag');
          innerTags.forEach(t => {
            t.style.opacity   = '1';
            t.style.transform = 'translateY(0)';
          });
          tagObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    tagObserver.observe(card);
  });

});