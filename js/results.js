/**
 * Origin Central School — Academic Results Controller
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initResultsPage() {
    const listEl = document.getElementById('results-list');
    if (!listEl) return;

    const yearSelect = document.getElementById('results-year-filter');
    const classSelect = document.getElementById('results-class-filter');

    function render() {
      const year = yearSelect ? yearSelect.value : 'All';
      const cls = classSelect ? classSelect.value : 'All';
      const all = OCS.Storage.getAll('results').filter((r) => r.published !== false);

      const filtered = all.filter((r) => {
        const matchYear = year === 'All' || r.year === year;
        const matchCls = cls === 'All' || r.class === cls;
        return matchYear && matchCls;
      });

      if (!filtered.length) {
        listEl.innerHTML = `
          <div class="empty-state">
            <h4>No Sample Results Found</h4>
            <p>Select another academic year or class filter.</p>
          </div>
        `;
        return;
      }

      const { escapeHTML } = OCS.Utils;
      listEl.innerHTML = filtered
        .map(
          (res) => `
          <article class="card" style="margin-bottom:1.25rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
              <div>
                <div class="card-meta">
                  <span>${escapeHTML(res.year)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>${escapeHTML(res.class)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>${escapeHTML(res.examName)}</span>
                </div>
                <h3 style="margin:0;">${escapeHTML(res.studentName)} (Roll No: <span class="tabular-nums">${escapeHTML(res.rollNo)}</span>)</h3>
              </div>
              <div style="text-align:right;">
                <div style="font-family:var(--font-heading);font-size:1.45rem;font-weight:700;color:var(--color-primary);" class="tabular-nums">${escapeHTML(res.percentage)}%</div>
                <div style="font-size:0.8rem;color:var(--color-success);font-weight:600;">Overall Grade: ${escapeHTML(res.grade)}</div>
              </div>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th class="text-right">Max Marks</th>
                    <th class="text-right">Obtained Marks</th>
                    <th class="text-right">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  ${(res.subjects || [])
                    .map(
                      (s) => `
                    <tr>
                      <td>${escapeHTML(s.name)}</td>
                      <td class="text-right tabular-nums">${escapeHTML(s.max)}</td>
                      <td class="text-right tabular-nums"><strong>${escapeHTML(s.obtained)}</strong></td>
                      <td class="text-right">${escapeHTML(s.grade)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
            <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-outline btn-sm js-download-result" data-id="${escapeHTML(res.id)}">Download Sample Result Sheet</button>
            </div>
          </article>
        `
        )
        .join('');

      listEl.querySelectorAll('.js-download-result').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = OCS.Storage.getById('results', btn.getAttribute('data-id'));
          if (!item) return;
          const lines = [
            `ORIGIN CENTRAL SCHOOL — SAMPLE RESULT DOCUMENT`,
            `Student: ${item.studentName} | Class: ${item.class} | Roll No: ${item.rollNo}`,
            `Examination: ${item.examName} (${item.year})`,
            `------------------------------------------------------------`,
            ...(item.subjects || []).map((s) => `${s.name}: ${s.obtained}/${s.max} (${s.grade})`),
            `------------------------------------------------------------`,
            `Overall Percentage: ${item.percentage}% | Grade: ${item.grade}`,
          ];
          OCS.Utils.downloadTextDocument(`Result_${item.rollNo}_${item.year}.txt`, lines.join('\n'));
          OCS.Components.showToast('Sample result document downloaded.', 'success');
        });
      });
    }

    if (yearSelect) yearSelect.addEventListener('change', render);
    if (classSelect) classSelect.addEventListener('change', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', initResultsPage);
})(window);
