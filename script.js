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

  // Technical Article Modal Handler
  const modalOverlay = document.getElementById('article-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDate = document.getElementById('modal-date');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const articleData = {
    'article-1': {
      title: 'Building Production-Ready Flutter Apps with Clean Architecture & Riverpod',
      date: 'Aug 2026 • 6 min read',
      content: `
        <p>Architecting scalable mobile applications requires a decoupled structure that isolates business logic from UI rendering and external data sources. In this article, we explore how combining Clean Architecture with Riverpod ensures testability, scalability, and maintainability across large Flutter projects.</p>
        
        <h3>The Core Layers</h3>
        <p>Clean Architecture divides the application into three essential concentric layers:</p>
        <ul>
          <li><strong>Domain Layer:</strong> Contains pure Dart Entities and Use Cases. This layer has zero dependencies on Flutter UI or external packages, representing the business rules.</li>
          <li><strong>Data Layer:</strong> Implements Repositories, Data Sources (Remote APIs, Local SQLite/Hive), and Data Models (JSON serialization).</li>
          <li><strong>Presentation Layer:</strong> Consists of Flutter Widgets, State Notifiers, and ViewModels powered by Riverpod.</li>
        </ul>

        <h3>Why Riverpod over Legacy State Management?</h3>
        <p>Riverpod eliminates <code>BuildContext</code> dependencies, prevents runtime provider lookup errors, and provides compile-time safety. By using <code>AsyncNotifierProvider</code> or <code>StateNotifierProvider</code>, state transitions (Loading, Success, Error) are handled predictably and cleanly.</p>

        <h3>Practical Takeaways from Production</h3>
        <p>When publishing apps like <em>NECX</em> to the Google Play Store, Clean Architecture enabled independent feature modules, simplified Firebase and Supabase integration, and reduced regression testing cycles by 60%.</p>
      `
    },
    'article-2': {
      title: 'Real-Time Audio Streaming in Flutter: Architecture & Best Practices',
      date: 'Aug 2026 • 5 min read',
      content: `
        <p>Developing <em>Sargam FM</em>, a live radio streaming application on Google Play Store, required solving complex audio buffering, background playback, and network resilience challenges.</p>
        
        <h3>Audio Service & Background Execution</h3>
        <p>Mobile operating systems (Android and iOS) aggressively terminate background processes to preserve battery. Utilizing native audio services with background notifications and media lock-screen controls ensures continuous uninterrupted audio playback.</p>

        <h3>Managing Network Fluctuations</h3>
        <p>Radio streams over cellular networks frequently experience latency spikes and packet loss. Implementing dynamic buffer management and automatic reconnection handlers ensures smooth listening experiences even on low-bandwidth 3G/4G connections.</p>
      `
    },
    'article-3': {
      title: 'Exploring the Fusion of Flutter & AI in Modern Mobile Applications',
      date: 'Aug 2026 • 7 min read',
      content: `
        <p>The intersection of cross-platform Flutter development and Artificial Intelligence opens vast horizons for personalized mobile user experiences. From on-device machine learning with TensorFlow Lite to cloud-based LLM APIs (like ChatGPT and Gemini), mobile apps are evolving from static tools into intelligent assistants.</p>

        <h3>Integrating Intelligent Features</h3>
        <p>Key integration patterns include:</p>
        <ul>
          <li><strong>Conversational Assistants:</strong> Streaming response tokens directly into Flutter chat interfaces using WebSockets or Server-Sent Events (SSE).</li>
          <li><strong>Computer Vision & OCR:</strong> Real-time text recognition and image analysis for automated document processing and scanning.</li>
          <li><strong>Personalized Recommendations:</strong> On-device predictive caching based on user interaction patterns.</li>
        </ul>
      `
    },
    'article-4': {
      title: 'Backend Strategy for Mobile Developers: Firebase vs Supabase vs Django REST',
      date: 'Aug 2026 • 5 min read',
      content: `
        <p>Choosing the right backend infrastructure is critical for mobile app scalability, cost efficiency, and development velocity. Here is a breakdown of when to choose Firebase, Supabase, or custom Django REST APIs:</p>
        
        <h3>1. Firebase (BaaS)</h3>
        <p>Ideal for rapid MVP launches, real-time Firestore listeners, instant push notifications (FCM), and authentication. Best for solo projects like <em>NECX</em> needing fast turnaround.</p>

        <h3>2. Supabase (Open-Source SQL BaaS)</h3>
        <p>Provides the flexibility of PostgreSQL with relational querying, Row Level Security (RLS), and instant REST/GraphQL APIs without NoSQL lock-in.</p>

        <h3>3. Django & Django REST Framework (Custom Backend)</h3>
        <p>When complex business logic, custom payment gateways, heavy background tasks (Celery), and enterprise database schemas are needed, Django REST Framework provides complete control and robustness.</p>
      `
    }
  };

  document.querySelectorAll('.article-read-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const articleId = btn.getAttribute('data-article');
      if (articleData[articleId] && modalOverlay) {
        modalTitle.textContent = articleData[articleId].title;
        modalDate.textContent = articleData[articleId].date;
        modalBody.innerHTML = articleData[articleId].content;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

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
