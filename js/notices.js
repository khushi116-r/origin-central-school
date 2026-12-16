/**
 * Origin Central School — Notice Board & Notice Details Controller
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initNoticeBoard() {
    const grid = document.getElementById('notices-grid');
    if (!grid) return;

    const searchInput = document.getElementById('notice-search');
    const dateInput = document.getElementById('notice-date');
    const tabs = document.querySelectorAll('#notice-category-tabs .filter-tab');
    let activeCategory = 'All';

    function render() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const dateFilter = dateInput ? dateInput.value : '';
      const all = OCS.Storage.getAll('notices').filter((n) => n.published !== false);

      const filtered = all.filter((n) => {
        const matchCat = activeCategory === 'All' || n.category === activeCategory;
        const matchQuery =
          !query ||
          n.title.toLowerCase().includes(query) ||
          n.summary.toLowerCase().includes(query) ||
          n.category.toLowerCase().includes(query);
        const matchDate = !dateFilter || n.date >= dateFilter;
        return matchCat && matchQuery && matchDate;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h4>No Notices Match Your Filter</h4>
            <p>Try clearing the search query or selecting "All Categories".</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(OCS.Components.renderNoticeCard).join('');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.getAttribute('data-category') || 'All';
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', OCS.Utils.debounce(render, 180));
    if (dateInput) dateInput.addEventListener('change', render);

    render();
  }

  function initNoticeDetails() {
    const container = document.getElementById('notice-detail-mount');
    if (!container) return;

    const id = OCS.Utils.getQueryParam('id');
    const notices = OCS.Storage.getAll('notices');
    const notice = notices.find((n) => n.id === id) || notices[0];

    if (!notice) {
      container.innerHTML = `<div class="empty-state"><h4>Notice Not Found</h4></div>`;
      return;
    }

    const { escapeHTML, formatDate, resolvePath } = OCS.Utils;
    container.innerHTML = `
      <article class="card" style="padding:2rem;">
        <div class="card-meta" style="margin-bottom:0.75rem;">
          <span>${escapeHTML(notice.category)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="tabular-nums">Published ${formatDate(notice.date)}</span>
          <span aria-hidden="true">&middot;</span>
          <span>Ref: ${escapeHTML(notice.id)}</span>
          ${notice.important ? '<span aria-hidden="true">&middot;</span><strong style="color:var(--color-danger);">Important Announcement</strong>' : ''}
        </div>
        <h2 style="margin-bottom:1rem;">${escapeHTML(notice.title)}</h2>
        <p style="font-size:1.05rem;font-weight:500;color:var(--color-primary);margin-bottom:1rem;">${escapeHTML(notice.summary)}</p>
        <p style="color:var(--color-text);margin-bottom:1.75rem;">${escapeHTML(notice.content)}</p>
        <div style="display:flex;align-items:center;gap:0.85rem;flex-wrap:wrap;padding-top:1.25rem;border-top:1px solid var(--color-border);">
          <button type="button" class="btn btn-primary js-download-notice" data-id="${escapeHTML(notice.id)}">Download Official Circular</button>
          <a href="${resolvePath('pages/notices.html')}" class="btn btn-outline">Back to Notice Board</a>
        </div>
      </article>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNoticeBoard();
    initNoticeDetails();
  });
})(window);
