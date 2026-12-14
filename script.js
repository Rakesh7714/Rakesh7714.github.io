/* ==========================================================================
   RAKESH GIRI - PORTFOLIO INTERACTIVITY SCRIPT
   ========================================================================== */

// Apply saved theme immediately to avoid flash
(() => {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const renderIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  // Light / Dark Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const updateThemeIcon = (theme) => {
    if (!themeToggle) return;
    const iconName = theme === 'light' ? 'moon' : 'sun';
    themeToggle.innerHTML = `<i data-lucide="${iconName}"></i>`;
    renderIcons();
  };

  updateThemeIcon(document.documentElement.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      if (next === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    });
  }

  // Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  const setMobileMenuIcon = (isOpen) => {
    if (!mobileToggle) return;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileToggle.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}"></i>`;
    renderIcons();
  };

  if (mobileToggle && navLinks) {
    const closeMobileMenu = (returnFocus = false) => {
      if (!navLinks.classList.contains('active')) return;
      navLinks.classList.remove('active');
      setMobileMenuIcon(false);
      if (returnFocus) mobileToggle.focus();
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('active');
      setMobileMenuIcon(isOpen);
    });

    // Close mobile menu on any link or CTA click inside nav
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu(true);
    });

    // Close mobile menu when clicking outside navbar
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar')) closeMobileMenu(false);
    });
  }

  // Initial Lucide icon render across page
  renderIcons();

  // Active Link on Scroll using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link[href^="#"]');

  const setActiveNav = (id) => {
    navItems.forEach(item => {
      const isMatch = item.getAttribute('href') === `#${id}`;
      item.classList.toggle('active', isMatch);
      if (isMatch) {
        item.setAttribute('aria-current', 'true');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  };

  if (sections.length && navItems.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.getAttribute('id'));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }

  // Project Filtering Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = '';
        } else {
          const categories = card.getAttribute('data-category');
          if (categories && categories.includes(filterValue)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });

  // Dynamic Copyright Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // One-Click Copy Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('rakeshgirirg224@gmail.com');
        copyEmailBtn.innerHTML = '<i data-lucide="check"></i> Copied';
        renderIcons();
        setTimeout(() => {
          copyEmailBtn.innerHTML = '<i data-lucide="copy"></i> Copy';
          renderIcons();
        }, 2000);
      } catch {
        // Fallback ignored if clipboard unavailable
      }
    });
  }

  // Contact Form Handler with Validation, Loading State & Spam Protection
  const contactForm = document.getElementById('contact-form');
  const formLoadedAt = Date.now();
  if (contactForm) {
    const feedbackEl = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('submit-btn');

    const showFeedback = (type, text) => {
      if (!feedbackEl) return;
      feedbackEl.className = `form-feedback ${type}`;
      feedbackEl.textContent = text;
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Honeypot & timing spam check
      const honeypot = document.getElementById('company_website');
      if ((honeypot && honeypot.value.trim() !== '') || Date.now() - formLoadedAt < 1500) {
        showFeedback('error', 'Submission blocked by spam protection. Please try again.');
        return;
      }

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subjectInput = document.getElementById('subject') ? document.getElementById('subject').value.trim() : '';
      const message = document.getElementById('message').value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (name.length < 2) {
        showFeedback('error', 'Please enter your name (at least 2 characters).');
        return;
      }
      if (!emailRegex.test(email)) {
        showFeedback('error', 'Please enter a valid email address.');
        return;
      }
      if (subjectInput.length < 3) {
        showFeedback('error', 'Please enter a subject (at least 3 characters).');
        return;
      }
      if (message.length < 10) {
        showFeedback('error', 'Please write a message of at least 10 characters.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i data-lucide="loader-2"></i> Preparing Email...';
        renderIcons();
      }

      const subject = encodeURIComponent(`${subjectInput} — from ${name}`);
      const body = encodeURIComponent(`Hi Rakesh,\n\n${message}\n\nFrom: ${name} (${email})`);

      setTimeout(() => {
        window.location.href = `mailto:rakeshgirirg224@gmail.com?subject=${subject}&body=${body}`;
        showFeedback('success', 'Your email client has been opened with your message. You can also email rakeshgirirg224@gmail.com directly.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i data-lucide="send"></i> Send Message';
          renderIcons();
        }
        contactForm.reset();
      }, 350);
    });
  }
});
