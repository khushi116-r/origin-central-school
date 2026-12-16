/**
 * Origin Central School — Main Entry & Homepage Controller
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function hydrateBrandSlots() {
    const cfg = OCS.getConfig();
    const { escapeHTML } = OCS.Utils;

    document.querySelectorAll('[data-school-name]').forEach((el) => {
      el.textContent = cfg.schoolName;
    });
    document.querySelectorAll('[data-school-address]').forEach((el) => {
      el.textContent = cfg.address;
    });
    document.querySelectorAll('[data-school-phone]').forEach((el) => {
      el.textContent = cfg.phone;
    });
    document.querySelectorAll('[data-school-email]').forEach((el) => {
      el.textContent = cfg.email;
    });
    document.querySelectorAll('[data-school-affiliation]').forEach((el) => {
      el.textContent = cfg.affiliationNumber;
    });
    document.querySelectorAll('[data-school-timings]').forEach((el) => {
      el.textContent = cfg.timings;
    });
    document.querySelectorAll('[data-homepage-announcement]').forEach((el) => {
      el.textContent = cfg.homepageAnnouncement;
    });
    document.querySelectorAll('[data-principal-name]').forEach((el) => {
      el.textContent = cfg.principal.name;
    });
    document.querySelectorAll('[data-principal-designation]').forEach((el) => {
      el.textContent = cfg.principal.designation;
    });
    document.querySelectorAll('[data-principal-message]').forEach((el) => {
      el.textContent = cfg.principal.message;
    });

    const heroImg = document.getElementById('hero-campus-img');
    if (heroImg) heroImg.src = cfg.images.hero;

    const principalImg = document.getElementById('principal-portrait-img');
    if (principalImg) principalImg.src = cfg.images.principal;

    const welcomeImg = document.getElementById('welcome-campus-img');
    if (welcomeImg) welcomeImg.src = cfg.images.smartClassroom;

    const faqList = document.querySelectorAll('.faq-question');
    faqList.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Render editable age criteria table if present
    const ageBody = document.getElementById('age-criteria-body');
    if (ageBody) {
      ageBody.innerHTML = cfg.ageCriteria
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeHTML(row.className)}</strong></td>
            <td>${escapeHTML(row.minAge)}</td>
          </tr>
        `
        )
        .join('');
    }
  }

  function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = Number(el.getAttribute('data-counter-target')) || 0;
      const suffix = el.getAttribute('data-counter-suffix') || '';
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        el.textContent = value.toLocaleString('en-IN') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in global) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((c) => observer.observe(c));
    } else {
      counters.forEach(animate);
    }
  }

  function initHomepageSections() {
    const noticesGrid = document.getElementById('home-notices-grid');
    if (noticesGrid) {
      const notices = OCS.Storage.getAll('notices')
        .filter((n) => n.published !== false)
        .slice(0, 3);
      noticesGrid.innerHTML = notices.map(OCS.Components.renderNoticeCard).join('');
    }

    const eventsGrid = document.getElementById('home-events-grid');
    if (eventsGrid) {
      const events = OCS.Storage.getAll('events').slice(0, 3);
      eventsGrid.innerHTML = events.map(OCS.Components.renderEventCard).join('');
    }

    const galleryGrid = document.getElementById('home-gallery-grid');
    if (galleryGrid) {
      const items = OCS.Storage.getAll('gallery')
        .filter((g) => g.published !== false)
        .slice(0, 6);
      const lb = OCS.Components.ensureLightbox(items);
      galleryGrid.innerHTML = items
        .map(
          (item, idx) => `
          <div class="gallery-item" data-index="${idx}" tabindex="0" role="button" aria-label="View ${OCS.Utils.escapeHTML(item.title)}">
            <img src="${OCS.Utils.escapeHTML(item.image)}" alt="${OCS.Utils.escapeHTML(item.title)}" loading="lazy" />
            <div class="gallery-caption">
              <h4>${OCS.Utils.escapeHTML(item.title)}</h4>
              <span>${OCS.Utils.escapeHTML(item.category)}</span>
            </div>
          </div>
        `
        )
        .join('');

      galleryGrid.querySelectorAll('.gallery-item').forEach((el) => {
        const open = () => lb.showAt(Number(el.getAttribute('data-index')));
        el.addEventListener('click', open);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('site-header-mount')) {
      OCS.Components.renderHeader();
    }
    if (document.getElementById('site-footer-mount')) {
      OCS.Components.renderFooter();
    }
    OCS.Navigation.initNavigation();
    hydrateBrandSlots();
    initAnimatedCounters();
    initHomepageSections();
  });
})(window);
