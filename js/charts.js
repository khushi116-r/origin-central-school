/**
 * Origin Central School — Chart.js Visualization Wrappers
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});
  const instances = {};

  function destroyChart(canvasId) {
    if (instances[canvasId]) {
      instances[canvasId].destroy();
      delete instances[canvasId];
    }
  }

  function renderAttendanceChart(canvasId, monthlyData) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof global.Chart === 'undefined') return;
    destroyChart(canvasId);

    const labels = monthlyData.map((m) => m.month);
    const present = monthlyData.map((m) => m.present);
    const working = monthlyData.map((m) => m.working);

    instances[canvasId] = new global.Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Days Present',
            data: present,
            backgroundColor: '#2563EB',
            borderRadius: 4,
          },
          {
            label: 'Working Days',
            data: working,
            backgroundColor: '#DCE3EE',
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
        },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 5 } },
        },
      },
    });
  }

  function renderAdminAdmissionsChart(canvasId, admissions, enquiries) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof global.Chart === 'undefined') return;
    destroyChart(canvasId);

    const approved = admissions.filter((a) => a.status === 'Approved').length;
    const review = admissions.filter((a) => a.status === 'Under Review').length;
    const pending = admissions.filter((a) => a.status === 'Pending').length;
    const rejected = admissions.filter((a) => a.status === 'Rejected').length;

    instances[canvasId] = new global.Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Total Enquiries', 'Pending Apps', 'Under Review', 'Approved', 'Rejected'],
        datasets: [
          {
            label: 'Count (Demo Data)',
            data: [enquiries.length, pending, review, approved, rejected],
            backgroundColor: ['#102A43', '#F4B942', '#2563EB', '#15803D', '#B91C1C'],
            borderRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { precision: 0 } },
        },
      },
    });
  }

  function renderAdminStudentsChart(canvasId, students) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof global.Chart === 'undefined') return;
    destroyChart(canvasId);

    const groups = {
      'Primary (I–V)': 0,
      'Middle (VI–VIII)': 0,
      'Secondary (IX–X)': 0,
      'Sr. Secondary (XI–XII)': 0,
    };

    students.forEach((s) => {
      const cls = String(s.class || '');
      if (/\b(I|II|III|IV|V|Nursery|LKG|UKG)\b/.test(cls)) groups['Primary (I–V)']++;
      else if (/\b(VI|VII|VIII)\b/.test(cls)) groups['Middle (VI–VIII)']++;
      else if (/\b(IX|X)\b/.test(cls)) groups['Secondary (IX–X)']++;
      else groups['Sr. Secondary (XI–XII)']++;
    });

    instances[canvasId] = new global.Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: Object.keys(groups),
        datasets: [
          {
            data: Object.values(groups),
            backgroundColor: ['#102A43', '#2563EB', '#F4B942', '#3B82F6'],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
        },
      },
    });
  }

  OCS.Charts = {
    renderAttendanceChart,
    renderAdminAdmissionsChart,
    renderAdminStudentsChart,
  };
})(window);
