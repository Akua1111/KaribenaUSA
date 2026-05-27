// ================================================================
// KARIBEÑA — main.js
// ================================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------
  // HEADER: Add scrolled class for visual state change
  // ---------------------------------------------------------------
  const header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------------
  // MOBILE MENU (hamburger toggle)
  // Adds/removes .nav-open class on body to show/hide nav
  // ---------------------------------------------------------------
  const menuBtn = document.querySelector('.btn-menu');
  const mainNav = document.querySelector('.main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      document.body.classList.toggle('nav-open');
    });
    // Close on nav link click
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
      });
    });
  }

  // ---------------------------------------------------------------
  // NEWSLETTER FORM: Basic feedback
  // Edit: replace the alert with your actual form handler
  //       e.g. Mailchimp embed, ConvertKit, Buttondown, etc.
  // ---------------------------------------------------------------
  const nlForms = document.querySelectorAll('.nl-form');
  nlForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button');
      if (input && input.value) {
        btn.textContent = 'Subscribed ✓';
        btn.style.background = 'var(--green-deep)';
        input.value = '';
        // TODO: Replace with your actual newsletter integration
        // Example for Mailchimp: POST to their API
        // Example for ConvertKit: POST to their API
      }
    });
  });

  // ---------------------------------------------------------------
  // ACTIVE NAV: Highlight current page link
  // ---------------------------------------------------------------
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });

  // ---------------------------------------------------------------
  // FADE-IN ANIMATION on scroll
  // Elements with class .fade-in will animate when visible
  // ---------------------------------------------------------------
  if ('IntersectionObserver' in window) {
    const fadeEls = document.querySelectorAll('.story-card, .archive-item, .grant-card, .priority-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

});

// ================================================================
// MOBILE NAV STYLES — injected via JS for single-file simplicity
// ================================================================
const mobileNavStyle = document.createElement('style');
mobileNavStyle.textContent = `
  @media (max-width: 768px) {
    .main-nav {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--black);
      display: flex !important;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 32px;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      z-index: 200;
    }
    .main-nav a {
      font-size: 40px !important;
      color: var(--cream) !important;
    }
    body.nav-open .main-nav {
      transform: translateX(0);
    }
    body.nav-open .btn-menu {
      position: fixed;
      top: 20px; right: 20px;
      z-index: 300;
    }
  }
`;
document.head.appendChild(mobileNavStyle);
