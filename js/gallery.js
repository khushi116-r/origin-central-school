/**
 * Origin Central School — Photo Gallery & Lightbox Controller
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initGallery() {
    const grid = document.getElementById('full-gallery-grid');
    if (!grid) return;

    const tabs = document.querySelectorAll('#gallery-filter-tabs .filter-tab');
    let activeCategory = 'All';

    function render() {
      const items = OCS.Storage.getAll('gallery').filter((g) => g.published !== false);
      const filtered =
        activeCategory === 'All'
          ? items
          : items.filter((g) => g.category === activeCategory);

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h4>No Photographs in This Category</h4>
            <p>Select another category or add new gallery items from the Admin Dashboard.</p>
          </div>
        `;
        return;
      }

      const lb = OCS.Components.ensureLightbox(filtered);
      const { escapeHTML } = OCS.Utils;

      grid.innerHTML = filtered
        .map(
          (item, idx) => `
          <div class="gallery-item" data-index="${idx}" tabindex="0" role="button" aria-label="Open ${escapeHTML(item.title)}">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy" />
            <div class="gallery-caption">
              <h4>${escapeHTML(item.title)}</h4>
              <span>${escapeHTML(item.category)}</span>
            </div>
          </div>
        `
        )
        .join('');

      grid.querySelectorAll('.gallery-item').forEach((el) => {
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

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.getAttribute('data-category') || 'All';
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', initGallery);
})(window);
