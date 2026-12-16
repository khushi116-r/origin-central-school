/**
 * Origin Central School — Navigation, Sticky Header, Mobile Drawer & Floating Widgets
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initNavigation() {
    const header = document.getElementById('site-header');
    const drawer = document.getElementById('mobile-nav-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const topBtn = document.getElementById('back-to-top-btn');
    const waBtn = document.getElementById('whatsapp-widget-btn');

    if (header) {
      global.addEventListener(
        'scroll',
        () => {
          if (global.scrollY > 24) header.classList.add('is-scrolled');
          else header.classList.remove('is-scrolled');

          if (topBtn) {
            if (global.scrollY > 360) topBtn.classList.add('visible');
            else topBtn.classList.remove('visible');
          }
        },
        { passive: true }
      );
    }

    if (openBtn && drawer) {
      openBtn.addEventListener('click', () => {
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
      });
    }

    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      });
    }

    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) {
          drawer.classList.remove('open');
          drawer.setAttribute('aria-hidden', 'true');
        }
      });

      drawer.querySelectorAll('.mobile-nav-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.mobile-nav-item');
          const isOpen = item.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(isOpen));
        });
      });
    }

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const cfg = OCS.getConfig();
        const digits = String(cfg.whatsappNumber || '').replace(/[^0-9]/g, '');
        if (digits.length >= 10) {
          global.location.href = `https://wa.me/${digits}?text=${encodeURIComponent('Hello Origin Central School Admissions Desk, I have an enquiry.')}`;
        } else {
          OCS.Components.showModal({
            title: 'WhatsApp Admissions Desk',
            bodyHtml: `
              <p>Connect directly with the <strong>${OCS.Utils.escapeHTML(cfg.schoolName)}</strong> Admissions Helpdesk.</p>
              <p style="font-size:0.9rem;color:var(--color-text-muted);">
                Configure the official WhatsApp phone number in <code>js/config.js</code> or via <strong>Admin Dashboard &rarr; Website Settings</strong>.
              </p>
              <div style="padding:0.9rem;background:var(--color-bg-light);border:1px solid var(--color-border);border-radius:6px;font-size:0.9rem;">
                <div><strong>Phone:</strong> ${OCS.Utils.escapeHTML(cfg.phone)}</div>
                <div><strong>Email:</strong> ${OCS.Utils.escapeHTML(cfg.email)}</div>
                <div><strong>Hours:</strong> ${OCS.Utils.escapeHTML(cfg.timings)}</div>
              </div>
            `,
            footerHtml: `<a href="${OCS.Utils.resolvePath('pages/contact.html')}" class="btn btn-primary btn-sm">Go to Contact Page</a>`,
          });
        }
      });
    }

    // Global delegated handler for notice circular downloads
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.js-download-notice');
      if (btn) {
        const id = btn.getAttribute('data-id');
        if (id) OCS.Components.downloadNoticeDocument(id);
      }
    });
  }

  OCS.Navigation = { initNavigation };
})(window);
