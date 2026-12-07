/* ==========================================================================
   Edriana Makhran — e-Resume Shared JavaScript (IMS458)
   Encapsulated via IIFE + self-contained feature modules (no global leaks)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Controller (Light / Dark Mode persisted in localStorage)
     ------------------------------------------------------------------------ */
  const ThemeController = (() => {
    const STORAGE_KEY = 'edriana-theme';
    const root = document.documentElement;
    let toggleBtn = null;

    const apply = (theme) => {
      const isDark = theme === 'dark';
      if (isDark) {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }

      if (toggleBtn) {
        const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
        toggleBtn.textContent = isDark ? '☀' : '☾';
        toggleBtn.setAttribute('aria-label', label);
        toggleBtn.setAttribute('title', label);
      }
    };

    const toggle = () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEY, nextTheme);
      apply(nextTheme);
    };

    const init = () => {
      toggleBtn = document.getElementById('themeToggle');
      apply(localStorage.getItem(STORAGE_KEY) || 'light');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', toggle);
      }
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Controller
     ------------------------------------------------------------------------ */
  const NavigationController = (() => {
    const init = () => {
      const navToggle = document.getElementById('navToggle');
      const navLinks = document.getElementById('navLinks');
      if (!navToggle || !navLinks) return;

      navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     3. Floating Back-to-Top Side Bubble Controller
     ------------------------------------------------------------------------ */
  const BackToTopController = (() => {
    const SCROLL_THRESHOLD = 160;

    const init = () => {
      const button = document.getElementById('backToTop');
      if (!button) return;

      const updateVisibility = () => {
        button.classList.toggle('is-visible', window.scrollY > SCROLL_THRESHOLD);
      };

      window.addEventListener('scroll', updateVisibility, { passive: true });
      updateVisibility();

      button.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     4. Background Falling Sakura Blossoms (˖𓍢ִ໋❀.ೃ࿔ / °❀.ೃ࿔*)
     ------------------------------------------------------------------------ */
  const SakuraBackground = (() => {
    const SYMBOLS = ['❀', '˖𓍢ִ໋❀.ೃ࿔', '°❀.ೃ࿔*', '❀', 'ೃ࿔*', '˖❀°', '❀'];
    const PALETTE = ['#e49cb7', '#d888a6', '#f0b8cc', '#c97b99', '#8c9658'];
    const PETAL_COUNT = 16;

    const createPetal = (index) => {
      const petal = document.createElement('span');
      petal.className = 'sakura-petal';
      petal.textContent = SYMBOLS[index % SYMBOLS.length];

      const leftPct = (Math.random() * 96 + 2).toFixed(1);
      const sizePx = (12 + Math.random() * 9).toFixed(1);
      const durationSec = (10 + Math.random() * 10).toFixed(1);
      const delaySec = (Math.random() * -18).toFixed(1);
      const swayPx = ((Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 44)).toFixed(0);
      const opacity = (0.38 + Math.random() * 0.36).toFixed(2);

      petal.style.setProperty('--petal-x', `${leftPct}%`);
      petal.style.setProperty('--petal-size', `${sizePx}px`);
      petal.style.setProperty('--petal-duration', `${durationSec}s`);
      petal.style.setProperty('--petal-delay', `${delaySec}s`);
      petal.style.setProperty('--petal-sway', `${swayPx}px`);
      petal.style.setProperty('--petal-opacity', opacity);
      petal.style.setProperty('--petal-color', PALETTE[index % PALETTE.length]);

      return petal;
    };

    const init = () => {
      const reducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion || document.querySelector('.sakura-layer')) return;

      const layer = document.createElement('div');
      layer.className = 'sakura-layer';
      layer.setAttribute('aria-hidden', 'true');

      for (let i = 0; i < PETAL_COUNT; i += 1) {
        layer.appendChild(createPetal(i));
      }

      document.body.prepend(layer);
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     5. Projects Filter Controller (All / Ongoing / In development / Demo)
     ------------------------------------------------------------------------ */
  const ProjectFilterController = (() => {
    const init = () => {
      const buttons = document.querySelectorAll('[data-filter]');
      const cards = document.querySelectorAll('[data-category]');
      const countEl = document.getElementById('filterCount');
      if (!buttons.length || !cards.length) return;

      const applyFilter = (selected) => {
        let visibleCount = 0;
        cards.forEach((card) => {
          const matches = selected === 'all' || card.getAttribute('data-category') === selected;
          card.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount += 1;
        });

        if (countEl) {
          countEl.textContent = `Showing ${visibleCount} of ${cards.length} projects`;
        }
      };

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', 'true');
          applyFilter(btn.getAttribute('data-filter'));
        });
      });

      applyFilter('all');
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     6. One-Click Copy Email Controller
     ------------------------------------------------------------------------ */
  const CopyEmailController = (() => {
    const copyText = async (text) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const temp = document.createElement('input');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    };

    const init = () => {
      const copyBtn = document.getElementById('copyEmailBtn');
      if (!copyBtn) return;

      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.getAttribute('data-email') || '';
        try {
          await copyText(email);
          copyBtn.textContent = 'Copied ✓';
          copyBtn.classList.add('is-copied');
          window.setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('is-copied');
          }, 2000);
        } catch (_err) {
          copyBtn.textContent = 'Copy failed';
        }
      });
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     7. Interactive Audio Greeting Controller
     ------------------------------------------------------------------------ */
  const AudioGreetingController = (() => {
    const GREETING_TEXT =
      'Hello! I am Edriana Makhran, a first-year Bachelor of Information Science student in Content Management. Welcome to my e-resume.';

    const init = () => {
      const btn = document.getElementById('playGreetingBtn');
      const status = document.getElementById('greetingStatus');
      if (!btn || !('speechSynthesis' in window)) return;

      btn.addEventListener('click', () => {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          btn.textContent = '▶ Play Audio Intro';
          if (status) status.textContent = 'Stopped.';
          return;
        }

        const utterance = new SpeechSynthesisUtterance(GREETING_TEXT);
        utterance.lang = 'en-US';
        utterance.rate = 0.98;
        utterance.onstart = () => {
          btn.textContent = '■ Stop Audio Intro';
          if (status) status.textContent = 'Playing voice introduction...';
        };
        utterance.onend = () => {
          btn.textContent = '▶ Play Audio Intro';
          if (status) status.textContent = 'Ready to play again.';
        };
        window.speechSynthesis.speak(utterance);
      });
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     8. Contact Form & Success Pop-up Modal Controller
     ------------------------------------------------------------------------ */
  const ContactFormController = (() => {
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

    const init = () => {
      const form = document.getElementById('contactForm');
      if (!form) return;

      const formAlert = document.getElementById('formAlert');
      const charCounter = document.getElementById('charCounter');
      const messageInput = document.getElementById('message');
      const modal = document.getElementById('successModal');
      const modalMessage = document.getElementById('modalMessage');
      const modalSummary = document.getElementById('modalSummary');
      const modalCloseBtn = document.getElementById('modalCloseBtn');
      const modalOkBtn = document.getElementById('modalOkBtn');

      const maxLen = Number(messageInput && messageInput.getAttribute('maxlength')) || 500;

      const updateCounter = () => {
        if (!messageInput || !charCounter) return;
        const len = messageInput.value.length;
        charCounter.textContent = `${len} / ${maxLen}`;
        charCounter.classList.toggle('is-near-limit', len >= maxLen - 50);
      };

      if (messageInput && charCounter) {
        messageInput.addEventListener('input', updateCounter);
        updateCounter();
      }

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
            if (!EMAIL_PATTERN.test(trimmed)) {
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
          input: messageInput,
          error: document.getElementById('messageError'),
          validate: (val) => (!val.trim() ? 'Please enter your message.' : ''),
        },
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
        if (!modal) return;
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
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        if (modalOkBtn) modalOkBtn.focus();
      };

      const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      };

      if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
      if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);

      if (modal) {
        modal.addEventListener('click', (event) => {
          if (event.target === modal) closeModal();
        });
      }

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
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
            formAlert.textContent =
              'Error: Please fill in all required fields with a valid email and try again.';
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
        updateCounter();

        openModal(senderName, senderEmail, subject);
      });
    };

    return { init };
  })();

  /* ------------------------------------------------------------------------
     App Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    ThemeController.init();
    NavigationController.init();
    BackToTopController.init();
    SakuraBackground.init();
    ProjectFilterController.init();
    CopyEmailController.init();
    AudioGreetingController.init();
    ContactFormController.init();
  });
})();
