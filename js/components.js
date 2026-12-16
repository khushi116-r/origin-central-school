/**
 * Origin Central School — Reusable UI Components
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function renderHeader() {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;

    const cfg = OCS.getConfig();
    const { escapeHTML, resolvePath, icon } = OCS.Utils;
    const currentPath = global.location.pathname || '';

    const navHtml = cfg.navigation
      .map((item) => {
        const hasChildren = Array.isArray(item.children) && item.children.length > 0;
        const resolvedHref = resolvePath(item.href);
        const isActive =
          currentPath.endsWith(item.href) ||
          (hasChildren && item.children.some((c) => currentPath.endsWith(c.href)));

        if (!hasChildren) {
          return `<li class="nav-item">
            <a href="${resolvedHref}" class="nav-link ${isActive ? 'active' : ''}">${escapeHTML(item.label)}</a>
          </li>`;
        }

        const subHtml = item.children
          .map((sub) => {
            const subActive = currentPath.endsWith(sub.href);
            return `<li><a href="${resolvePath(sub.href)}" class="${subActive ? 'active' : ''}">${escapeHTML(sub.label)}</a></li>`;
          })
          .join('');

        return `<li class="nav-item has-dropdown">
          <a href="${resolvedHref}" class="nav-link ${isActive ? 'active' : ''}" aria-haspopup="true" aria-expanded="false">
            <span>${escapeHTML(item.label)}</span>
            ${icon('chevronDown')}
          </a>
          <ul class="nav-dropdown">${subHtml}</ul>
        </li>`;
      })
      .join('');

    const mobileNavHtml = cfg.navigation
      .map((item) => {
        const hasChildren = Array.isArray(item.children) && item.children.length > 0;
        if (!hasChildren) {
          return `<li class="mobile-nav-item">
            <a href="${resolvePath(item.href)}">${escapeHTML(item.label)}</a>
          </li>`;
        }
        const subHtml = item.children
          .map((sub) => `<li><a href="${resolvePath(sub.href)}">${escapeHTML(sub.label)}</a></li>`)
          .join('');
        return `<li class="mobile-nav-item">
          <button type="button" class="mobile-nav-toggle" aria-expanded="false">
            <span>${escapeHTML(item.label)}</span>
            ${icon('chevronDown')}
          </button>
          <ul class="mobile-sublist">${subHtml}</ul>
        </li>`;
      })
      .join('');

    mount.innerHTML = `
      <div class="top-info-bar">
        <div class="container top-info-inner">
          <div class="top-info-list">
            <span class="top-info-item">${icon('phone')} <span>${escapeHTML(cfg.phone)}</span></span>
            <span class="top-info-item">${icon('mail')} <span>${escapeHTML(cfg.email)}</span></span>
            <span class="top-info-item">${icon('clock')} <span>${escapeHTML(cfg.timings)}</span></span>
          </div>
          <div class="top-info-right">
            <div class="top-social-links" aria-label="Social Media Links">
              <a href="${escapeHTML(cfg.social.facebook)}" aria-label="Facebook" title="Facebook">Fb</a>
              <a href="${escapeHTML(cfg.social.instagram)}" aria-label="Instagram" title="Instagram">Ig</a>
              <a href="${escapeHTML(cfg.social.youtube)}" aria-label="YouTube" title="YouTube">Yt</a>
            </div>
            <a href="${resolvePath('admin/login.html')}" class="top-admin-link">Admin Login</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="${resolvePath('index.html')}" class="brand-link">
            <img src="${resolvePath(cfg.logoPath)}" alt="${escapeHTML(cfg.schoolName)} Logo" class="brand-logo" />
            <span class="brand-text">
              <span class="brand-name">${escapeHTML(cfg.schoolName)}</span>
              <span class="brand-sub">${escapeHTML(cfg.category)}</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            <ul class="nav-list">${navHtml}</ul>
          </nav>

          <div class="header-actions">
            <a href="${resolvePath('parent/parent-login.html')}" class="btn btn-primary btn-sm btn-portal-desktop">Parent Portal</a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open menu">
              ${icon('menu')}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">
        <div class="mobile-nav-panel">
          <div class="mobile-nav-head">
            <strong>${escapeHTML(cfg.schoolName)}</strong>
            <button type="button" class="modal-close" id="mobile-menu-close" aria-label="Close menu">
              ${icon('x')}
            </button>
          </div>
          <ul class="mobile-nav-list">${mobileNavHtml}</ul>
          <div style="margin-top:auto;display:flex;flex-direction:column;gap:0.6rem;padding-top:1rem;border-top:1px solid var(--color-border);">
            <a href="${resolvePath('pages/online-admission.html')}" class="btn btn-accent">Apply for Admission</a>
            <a href="${resolvePath('parent/parent-login.html')}" class="btn btn-primary">Parent Portal</a>
            <a href="${resolvePath('admin/login.html')}" class="btn btn-outline">Admin Dashboard</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    const cfg = OCS.getConfig();
    const { escapeHTML, resolvePath, icon } = OCS.Utils;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                <img src="${resolvePath(cfg.logoPath)}" alt="${escapeHTML(cfg.schoolName)} Logo" />
                <div>
                  <div class="footer-brand-title">${escapeHTML(cfg.schoolName)}</div>
                  <div style="font-size:0.78rem;color:rgba(255,255,255,0.7);">${escapeHTML(cfg.category)}</div>
                </div>
              </div>
              <p class="footer-desc">
                Dedicated to balanced academic rigor, ethical character formation, and holistic student growth through modern CBSE pedagogy.
              </p>
              <div style="font-size:0.8rem;color:rgba(255,255,255,0.75);">
                CBSE Affiliation No.: ${escapeHTML(cfg.affiliationNumber)}
              </div>
              <div class="footer-social">
                <a href="${escapeHTML(cfg.social.facebook)}" aria-label="Facebook">Fb</a>
                <a href="${escapeHTML(cfg.social.instagram)}" aria-label="Instagram">Ig</a>
                <a href="${escapeHTML(cfg.social.youtube)}" aria-label="YouTube">Yt</a>
                <a href="${escapeHTML(cfg.social.linkedin)}" aria-label="LinkedIn">In</a>
              </div>
            </div>

            <div>
              <h4 class="footer-heading">Quick Links</h4>
              <ul class="footer-links">
                <li><a href="${resolvePath('pages/about.html')}">About Us</a></li>
                <li><a href="${resolvePath('pages/admissions.html')}">Admissions Overview</a></li>
                <li><a href="${resolvePath('pages/online-admission.html')}">Online Admission Form</a></li>
                <li><a href="${resolvePath('pages/admission-status.html')}">Admission Status</a></li>
                <li><a href="${resolvePath('pages/notices.html')}">Notice Board</a></li>
                <li><a href="${resolvePath('pages/careers.html')}">Careers &amp; Vacancies</a></li>
                <li><a href="${resolvePath('pages/contact.html')}">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Academics &amp; Portals</h4>
              <ul class="footer-links">
                <li><a href="${resolvePath('pages/academics.html')}">Academic Overview</a></li>
                <li><a href="${resolvePath('pages/curriculum.html')}">CBSE Curriculum</a></li>
                <li><a href="${resolvePath('pages/faculty.html')}">Faculty Directory</a></li>
                <li><a href="${resolvePath('pages/results.html')}">Academic Results</a></li>
                <li><a href="${resolvePath('pages/facilities.html')}">Campus Facilities</a></li>
                <li><a href="${resolvePath('parent/parent-login.html')}">Parent Portal Login</a></li>
                <li><a href="${resolvePath('admin/login.html')}">Admin Dashboard</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Contact Information</h4>
              <ul class="footer-contact-list">
                <li>${icon('mapPin')} <span>${escapeHTML(cfg.address)}</span></li>
                <li>${icon('phone')} <span>${escapeHTML(cfg.phone)}</span></li>
                <li>${icon('mail')} <span>${escapeHTML(cfg.email)}</span></li>
                <li>${icon('clock')} <span>${escapeHTML(cfg.timings)}</span></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} ${escapeHTML(cfg.schoolName)}. All rights reserved.</span>
            <div class="footer-legal">
              <a href="${resolvePath('pages/privacy-policy.html')}">Privacy Policy</a>
              <a href="${resolvePath('pages/terms.html')}">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      <div class="floating-widgets">
        <button type="button" class="floating-btn whatsapp-btn" id="whatsapp-widget-btn" aria-label="Contact on WhatsApp" title="WhatsApp Enquiry">
          ${icon('messageCircle')}
        </button>
        <button type="button" class="floating-btn back-to-top-btn" id="back-to-top-btn" aria-label="Back to top" title="Back to top">
          ${icon('arrowUp')}
        </button>
      </div>
    `;
  }

  function renderPageBanner(title, subtitle, breadcrumbs) {
    const mount = document.getElementById('page-banner-mount');
    if (!mount) return;
    const { escapeHTML, resolvePath } = OCS.Utils;

    const crumbs = Array.isArray(breadcrumbs) ? breadcrumbs : [];
    const crumbsHtml = crumbs
      .map((c, idx) => {
        if (idx === crumbs.length - 1 || !c.href) {
          return `<span>${escapeHTML(c.label)}</span>`;
        }
        return `<a href="${resolvePath(c.href)}">${escapeHTML(c.label)}</a> <span class="breadcrumb-sep">/</span>`;
      })
      .join(' ');

    mount.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">${crumbsHtml}</nav>
          <h1>${escapeHTML(title)}</h1>
          ${subtitle ? `<p class="page-banner-sub">${escapeHTML(subtitle)}</p>` : ''}
        </div>
      </section>
    `;
  }

  function renderNoticeCard(notice) {
    const { escapeHTML, formatDate, resolvePath, icon } = OCS.Utils;
    return `
      <article class="card card-hover" style="display:flex;flex-direction:column;">
        <div class="card-meta">
          <span>${escapeHTML(notice.category)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="tabular-nums">${formatDate(notice.date)}</span>
          ${notice.important ? '<span aria-hidden="true">&middot;</span><strong style="color:var(--color-danger);">Important</strong>' : ''}
        </div>
        <h3 class="card-title">${escapeHTML(notice.title)}</h3>
        <p class="card-desc">${escapeHTML(notice.summary)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;margin-top:auto;">
          <a href="${resolvePath('pages/notice-details.html')}?id=${encodeURIComponent(notice.id)}" class="card-link">Read Notice ${icon('chevronRight')}</a>
          <button type="button" class="btn btn-outline btn-xs js-download-notice" data-id="${escapeHTML(notice.id)}">Download</button>
        </div>
      </article>
    `;
  }

  function renderEventCard(evt) {
    const { escapeHTML, formatDate } = OCS.Utils;
    return `
      <article class="card card-media card-hover">
        <div class="card-media-img">
          <img src="${escapeHTML(evt.image)}" alt="${escapeHTML(evt.title)}" loading="lazy" />
        </div>
        <div class="card-media-body">
          <div class="card-meta">
            <span>${escapeHTML(evt.category)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="tabular-nums">${formatDate(evt.date)}</span>
          </div>
          <h3 class="card-title">${escapeHTML(evt.title)}</h3>
          <p class="card-desc">${escapeHTML(evt.description)}</p>
          <div style="font-size:0.8rem;color:var(--color-text-muted);">Venue: ${escapeHTML(evt.venue)}</div>
        </div>
      </article>
    `;
  }

  function renderFacultyCard(member) {
    const { escapeHTML } = OCS.Utils;
    const initials = member.name
      .replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.)\s*/i, '')
      .split(' ')
      .slice(0, 2)
      .map((s) => s[0] || '')
      .join('')
      .toUpperCase();

    const avatarHtml = member.photo
      ? `<img src="${escapeHTML(member.photo)}" alt="${escapeHTML(member.name)}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:1px solid var(--color-border);" loading="lazy" />`
      : `<div style="width:72px;height:72px;border-radius:50%;background:var(--color-primary);color:var(--color-accent);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:700;font-size:1.25rem;flex-shrink:0;">${escapeHTML(initials)}</div>`;

    return `
      <article class="card card-hover" style="display:flex;flex-direction:column;gap:1rem;">
        <div style="display:flex;align-items:center;gap:1rem;">
          ${avatarHtml}
          <div>
            <h3 class="card-title" style="margin-bottom:0.2rem;">${escapeHTML(member.name)}</h3>
            <div style="font-size:0.85rem;font-weight:600;color:var(--color-secondary);">${escapeHTML(member.designation)}</div>
            <div style="font-size:0.78rem;color:var(--color-text-muted);">${escapeHTML(member.department)}</div>
          </div>
        </div>
        <div style="font-size:0.875rem;color:var(--color-text-muted);flex:1;">${escapeHTML(member.bio)}</div>
        <div style="padding-top:0.85rem;border-top:1px solid var(--color-border-subtle);font-size:0.82rem;display:flex;flex-direction:column;gap:0.25rem;">
          <div><strong>Subject:</strong> ${escapeHTML(member.subject)}</div>
          <div><strong>Qualification:</strong> ${escapeHTML(member.qualification)}</div>
          <div><strong>Experience:</strong> ${escapeHTML(member.experience)}</div>
        </div>
      </article>
    `;
  }

  function showToast(message, type = 'info') {
    let container = document.getElementById('ocs-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ocs-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${OCS.Utils.escapeHTML(message)}</span>
      <button type="button" class="toast-close" aria-label="Dismiss">&times;</button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 4500);
  }

  function showModal({ title, bodyHtml, footerHtml = '', size = 'md' }) {
    let backdrop = document.getElementById('ocs-global-modal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'ocs-global-modal';
      backdrop.className = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }

    backdrop.innerHTML = `
      <div class="modal-card ${size === 'lg' ? 'modal-lg' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3>${OCS.Utils.escapeHTML(title)}</h3>
          <button type="button" class="modal-close" aria-label="Close modal">${OCS.Utils.icon('x')}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    `;

    backdrop.classList.add('open');

    const close = () => backdrop.classList.remove('open');
    backdrop.querySelector('.modal-close').addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });

    return { backdrop, close };
  }

  function showConfirmDialog({ title, message, confirmText = 'Confirm', onConfirm }) {
    const modal = showModal({
      title,
      bodyHtml: `<p style="margin:0;">${OCS.Utils.escapeHTML(message)}</p>`,
      footerHtml: `
        <button type="button" class="btn btn-outline btn-sm js-cancel-confirm">Cancel</button>
        <button type="button" class="btn btn-danger btn-sm js-accept-confirm">${OCS.Utils.escapeHTML(confirmText)}</button>
      `,
    });

    modal.backdrop.querySelector('.js-cancel-confirm').addEventListener('click', modal.close);
    modal.backdrop.querySelector('.js-accept-confirm').addEventListener('click', () => {
      modal.close();
      if (typeof onConfirm === 'function') onConfirm();
    });
  }

  function ensureLightbox(items) {
    let lb = document.getElementById('ocs-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'ocs-lightbox';
      lb.className = 'lightbox-backdrop';
      lb.innerHTML = `
        <button type="button" class="lightbox-btn lightbox-close" aria-label="Close lightbox">&times;</button>
        <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image">&#10094;</button>
        <div class="lightbox-dialog">
          <img src="" alt="" class="lightbox-img" id="lb-img" />
          <div class="lightbox-info">
            <h4 id="lb-title"></h4>
            <p id="lb-caption"></p>
          </div>
        </div>
        <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image">&#10095;</button>
      `;
      document.body.appendChild(lb);

      lb.querySelector('.lightbox-close').addEventListener('click', () => lb.classList.remove('open'));
      lb.addEventListener('click', (e) => {
        if (e.target === lb) lb.classList.remove('open');
      });
    }

    let currentIndex = 0;

    function showAt(idx) {
      if (!items.length) return;
      currentIndex = (idx + items.length) % items.length;
      const item = items[currentIndex];
      lb.querySelector('#lb-img').src = item.image;
      lb.querySelector('#lb-img').alt = item.title;
      lb.querySelector('#lb-title').textContent = item.title;
      lb.querySelector('#lb-caption').textContent = `${item.category} · ${item.caption || ''}`;
      lb.classList.add('open');
    }

    lb.querySelector('.lightbox-prev').onclick = () => showAt(currentIndex - 1);
    lb.querySelector('.lightbox-next').onclick = () => showAt(currentIndex + 1);

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
      if (e.key === 'ArrowRight') showAt(currentIndex + 1);
    });

    return { showAt };
  }

  function downloadNoticeDocument(noticeId) {
    const notice = OCS.Storage.getById('notices', noticeId);
    if (!notice) return;
    const cfg = OCS.getConfig();
    const docText = [
      `${cfg.schoolName} (${cfg.category})`,
      `Address: ${cfg.address}`,
      `CBSE Affiliation No.: ${cfg.affiliationNumber}`,
      '====================================================================',
      `NOTICE ID: ${notice.id}`,
      `CATEGORY: ${notice.category}`,
      `DATE: ${notice.date}`,
      `TITLE: ${notice.title}`,
      '--------------------------------------------------------------------',
      notice.summary,
      '',
      notice.content,
      '',
      'Issued by: Office of the Principal, Origin Central School (Sample Document)',
    ].join('\n');
    OCS.Utils.downloadTextDocument(notice.attachmentName || `${notice.id}.txt`, docText);
    showToast('Notice circular downloaded.', 'success');
  }

  OCS.Components = {
    renderHeader,
    renderFooter,
    renderPageBanner,
    renderNoticeCard,
    renderEventCard,
    renderFacultyCard,
    showToast,
    showModal,
    showConfirmDialog,
    ensureLightbox,
    downloadNoticeDocument,
  };
})(window);
