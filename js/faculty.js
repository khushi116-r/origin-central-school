/**
 * Origin Central School — Faculty Directory Controller
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initFacultyDirectory() {
    const grid = document.getElementById('faculty-grid');
    if (!grid) return;

    const searchInput = document.getElementById('faculty-search');
    const tabs = document.querySelectorAll('#faculty-filter-tabs .filter-tab');
    let activeDept = 'All';

    function render() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const faculty = OCS.Storage.getAll('faculty');

      const filtered = faculty.filter((f) => {
        const matchDept = activeDept === 'All' || f.department === activeDept;
        const matchQ =
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.subject.toLowerCase().includes(q) ||
          f.designation.toLowerCase().includes(q);
        return matchDept && matchQ;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h4>No Faculty Profiles Match</h4>
            <p>Adjust the department filter or search term.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(OCS.Components.renderFacultyCard).join('');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeDept = tab.getAttribute('data-dept') || 'All';
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', OCS.Utils.debounce(render, 180));
    render();
  }

  document.addEventListener('DOMContentLoaded', initFacultyDirectory);
})(window);
