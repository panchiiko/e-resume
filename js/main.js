/* ==========================================================================
   Edriana Makhran — e-Resume Shared JavaScript (IMS458)
   Handles: Theme Toggle, Mobile Nav, Project Filters, Skills Filter,
            Contact Form Validation, Char Counter, Copy Email, Success Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------
     1. Dark / Light Theme Toggle (persisted via localStorage)
     ------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('edriana-theme');

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeToggle) {
        themeToggle.textContent = '☀';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
        themeToggle.setAttribute('title', 'Switch to light mode');
      }
    } else {
      root.removeAttribute('data-theme');
      if (themeToggle) {
        themeToggle.textContent = '☾';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        themeToggle.setAttribute('title', 'Switch to dark mode');
      }
    }
  };

  applyTheme(savedTheme || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('edriana-theme', nextTheme);
      applyTheme(nextTheme);
    });
  }

  /* ------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ------------------------------------------------------------------
     2b. Floating Back-to-Top Side Bubble
     ------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 160);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     2c. Falling Sakura Blossom Symbols (˖𓍢ִ໋❀.ೃ࿔ / °❀.ೃ࿔*)
     ------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && !document.querySelector('.sakura-layer')) {
    const sakuraLayer = document.createElement('div');
    sakuraLayer.className = 'sakura-layer';
    sakuraLayer.setAttribute('aria-hidden', 'true');

    const symbols = [
      '❀',
      '˖𓍢ִ໋❀.ೃ࿔',
      '°❀.ೃ࿔*',
      '❀',
      'ೃ࿔*',
      '˖❀°',
      '❀'
    ];
    const palette = ['#e49cb7', '#d888a6', '#f0b8cc', '#c97b99', '#8c9658'];
    const petalCount = 16;

    for (let i = 0; i < petalCount; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'sakura-petal';
      petal.textContent = symbols[i % symbols.length];

      const leftPct = (Math.random() * 96 + 2).toFixed(1);
      const sizePx = (12 + Math.random() * 9).toFixed(1);
      const durationSec = (10 + Math.random() * 10).toFixed(1);
      const delaySec = (Math.random() * -18).toFixed(1);
      const swayPx = ((Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 44)).toFixed(0);
      const opacity = (0.38 + Math.random() * 0.36).toFixed(2);
      const color = palette[i % palette.length];

      petal.style.setProperty('--petal-x', `${leftPct}%`);
      petal.style.setProperty('--petal-size', `${sizePx}px`);
      petal.style.setProperty('--petal-duration', `${durationSec}s`);
      petal.style.setProperty('--petal-delay', `${delaySec}s`);
      petal.style.setProperty('--petal-sway', `${swayPx}px`);
      petal.style.setProperty('--petal-opacity', opacity);
      petal.style.setProperty('--petal-color', color);

      sakuraLayer.appendChild(petal);
    }

    document.body.prepend(sakuraLayer);
  }

  /* ------------------------------------------------------------------
     3. Projects Page Filter Buttons (All / Ongoing / In development / Demo)
     ------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  const filterCount = document.getElementById('filterCount');

  if (filterButtons.length && projectCards.length) {
    const updateFilter = (selected) => {
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const matches = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });
      if (filterCount) {
        filterCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        updateFilter(btn.getAttribute('data-filter'));
      });
    });

    updateFilter('all');
  }

  /* ------------------------------------------------------------------
     4. One-Click Copy Email Button (Contact Details Card)
     ------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('input');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        copyEmailBtn.textContent = 'Copied ✓';
        copyEmailBtn.classList.add('is-copied');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
          copyEmailBtn.classList.remove('is-copied');
        }, 2000);
      } catch (_err) {
        copyEmailBtn.textContent = 'Copy failed';
      }
    });
  }

  /* ------------------------------------------------------------------
     5. Interactive Audio Greeting Button (Web Audio API fallback + Speech)
     ------------------------------------------------------------------ */
  const greetingBtn = document.getElementById('playGreetingBtn');
  const greetingStatus = document.getElementById('greetingStatus');

  if (greetingBtn && 'speechSynthesis' in window) {
    greetingBtn.addEventListener('click', () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        greetingBtn.textContent = '▶ Play Audio Intro';
        if (greetingStatus) greetingStatus.textContent = 'Stopped.';
        return;
      }
      const utterance = new SpeechSynthesisUtterance(
        'Hello! I am Edriana Makhran, a first-year Bachelor of Information Science student in Content Management. Welcome to my e-resume.'
      );
      utterance.lang = 'en-US';
      utterance.rate = 0.98;
      utterance.onstart = () => {
        greetingBtn.textContent = '■ Stop Audio Intro';
        if (greetingStatus) greetingStatus.textContent = 'Playing voice introduction...';
      };
      utterance.onend = () => {
        greetingBtn.textContent = '▶ Play Audio Intro';
        if (greetingStatus) greetingStatus.textContent = 'Ready to play again.';
      };
      window.speechSynthesis.speak(utterance);
    });
  }

  /* ------------------------------------------------------------------
     6. Contact Form Validation, Live Character Counter & Success Modal
     ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const charCounter = document.getElementById('charCounter');
  const messageInput = document.getElementById('message');
  const successModal = document.getElementById('successModal');
  const modalMessage = document.getElementById('modalMessage');
  const modalSummary = document.getElementById('modalSummary');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOkBtn = document.getElementById('modalOkBtn');

  if (messageInput && charCounter) {
    const maxLen = Number(messageInput.getAttribute('maxlength')) || 500;
    const updateCounter = () => {
      const len = messageInput.value.length;
      charCounter.textContent = `${len} / ${maxLen}`;
      charCounter.classList.toggle('is-near-limit', len >= maxLen - 50);
    };
    messageInput.addEventListener('input', updateCounter);
    updateCounter();
  }

  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (val) => (!val.trim() ? 'Please enter your name.' : ''),
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return 'Please enter your email address.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(trimmed)) {
          return 'Please enter a valid email address (e.g. name@example.com).';
        }
        return '';
      },
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (val) => (!val.trim() ? 'Please enter a subject.' : ''),
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (val) => (!val.trim() ? 'Please enter your message.' : ''),
    },
  };

  const setFieldState = (fieldObj, errorMsg) => {
    if (!fieldObj.input || !fieldObj.error) return;
    if (errorMsg) {
      fieldObj.input.classList.add('is-invalid');
      fieldObj.input.classList.remove('is-valid');
      fieldObj.input.setAttribute('aria-invalid', 'true');
      fieldObj.error.textContent = errorMsg;
    } else {
      fieldObj.input.classList.remove('is-invalid');
      fieldObj.input.classList.add('is-valid');
      fieldObj.input.removeAttribute('aria-invalid');
      fieldObj.error.textContent = '';
    }
  };

  Object.values(fields).forEach((fieldObj) => {
    if (!fieldObj.input) return;
    fieldObj.input.addEventListener('input', () => {
      if (fieldObj.input.classList.contains('is-invalid') || fieldObj.input.value.trim()) {
        setFieldState(fieldObj, fieldObj.validate(fieldObj.input.value));
      }
      if (formAlert && formAlert.classList.contains('is-visible')) {
        formAlert.classList.remove('is-visible');
      }
    });
  });

  const openModal = (senderName, senderEmail, subject) => {
    if (!successModal) return;
    if (modalMessage) {
      modalMessage.textContent = `Thank you, ${senderName}! Your message has been received. I will reply soon.`;
    }
    if (modalSummary) {
      modalSummary.textContent = '';
      const fromLine = document.createElement('div');
      const fromLabel = document.createElement('strong');
      fromLabel.textContent = 'From: ';
      fromLine.append(fromLabel, `${senderName} (${senderEmail})`);

      const subjectLine = document.createElement('div');
      const subjectLabel = document.createElement('strong');
      subjectLabel.textContent = 'Subject: ';
      subjectLine.append(subjectLabel, subject);

      modalSummary.append(fromLine, subjectLine);
    }
    successModal.classList.add('is-open');
    successModal.setAttribute('aria-hidden', 'false');
    if (modalOkBtn) modalOkBtn.focus();
  };

  const closeModal = () => {
    if (!successModal) return;
    successModal.classList.remove('is-open');
    successModal.setAttribute('aria-hidden', 'true');
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);

  if (successModal) {
    successModal.addEventListener('click', (event) => {
      if (event.target === successModal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && successModal && successModal.classList.contains('is-open')) {
      closeModal();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let hasErrors = false;

    Object.values(fields).forEach((fieldObj) => {
      const errMsg = fieldObj.validate(fieldObj.input.value);
      setFieldState(fieldObj, errMsg);
      if (errMsg) {
        hasErrors = true;
        if (!firstInvalid) firstInvalid = fieldObj.input;
      }
    });

    if (hasErrors) {
      if (formAlert) {
        formAlert.textContent = 'Error: Please fill in all required fields with a valid email and try again.';
        formAlert.classList.add('is-visible');
      }
      form.classList.remove('is-shaking');
      void form.offsetWidth;
      form.classList.add('is-shaking');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (formAlert) formAlert.classList.remove('is-visible');

    const senderName = fields.name.input.value.trim();
    const senderEmail = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();

    form.reset();
    Object.values(fields).forEach((fieldObj) => {
      if (fieldObj.input) fieldObj.input.classList.remove('is-valid', 'is-invalid');
    });
    if (charCounter) {
      charCounter.textContent = `0 / ${messageInput ? messageInput.getAttribute('maxlength') || 500 : 500}`;
      charCounter.classList.remove('is-near-limit');
    }

    openModal(senderName, senderEmail, subject);
  });
});
