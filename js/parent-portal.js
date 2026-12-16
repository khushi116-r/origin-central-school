/**
 * Origin Central School — Parent Portal / ERP Controller (Demo Mode)
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});
  const SESSION_KEY = 'ocs_parent_session_v1';

  function getSession() {
    try {
      const raw =
        global.sessionStorage.getItem(SESSION_KEY) ||
        global.localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(studentId, remember) {
    const payload = JSON.stringify({ studentId, loggedInAt: Date.now() });
    global.sessionStorage.setItem(SESSION_KEY, payload);
    if (remember) {
      global.localStorage.setItem(SESSION_KEY, payload);
    }
  }

  function logout() {
    global.sessionStorage.removeItem(SESSION_KEY);
    global.localStorage.removeItem(SESSION_KEY);
    global.location.href = OCS.Utils.resolvePath('parent/parent-login.html');
  }

  function getCurrentStudent() {
    const session = getSession();
    const students = OCS.Storage.getAll('students');
    if (!session) return students[0] || null;
    return students.find((s) => s.id === session.studentId) || students[0] || null;
  }

  function requireAuth() {
    if (!getSession()) {
      global.location.href = OCS.Utils.resolvePath('parent/parent-login.html');
      return false;
    }
    return true;
  }

  function renderParentShell(pageTitle, activeKey) {
    const mount = document.getElementById('parent-shell-mount');
    if (!mount) return;
    if (!requireAuth()) return;

    const cfg = OCS.getConfig();
    const student = getCurrentStudent();
    const { escapeHTML, resolvePath, icon } = OCS.Utils;

    const navItems = [
      { key: 'dashboard', label: 'Dashboard', href: 'parent/dashboard.html', ic: 'layout' },
      { key: 'attendance', label: 'Attendance', href: 'parent/attendance.html', ic: 'calendar' },
      { key: 'fees', label: 'Fee Details & Pay', href: 'parent/fee-details.html', ic: 'creditCard' },
      { key: 'history', label: 'Payment History', href: 'parent/payment-history.html', ic: 'fileText' },
      { key: 'results', label: 'Exam Results', href: 'parent/results.html', ic: 'award' },
      { key: 'assignments', label: 'Homework', href: 'parent/assignments.html', ic: 'bookOpen' },
      { key: 'profile', label: 'Profile & Messages', href: 'parent/profile.html', ic: 'users' },
    ];

    const initials = (student ? student.name : 'Parent')
      .split(' ')
      .slice(0, 2)
      .map((s) => s[0] || '')
      .join('')
      .toUpperCase();

    const sidebarHtml = `
      <aside class="portal-sidebar" id="portal-sidebar">
        <div class="portal-brand">
          <img src="${resolvePath(cfg.logoPath)}" alt="${escapeHTML(cfg.schoolName)} Logo" />
          <div class="portal-brand-text">
            <strong>${escapeHTML(cfg.schoolName)}</strong>
            <span>Parent Portal (Demo)</span>
          </div>
        </div>
        <nav class="portal-nav" aria-label="Parent Portal Navigation">
          ${navItems
            .map(
              (item) => `
            <a href="${resolvePath(item.href)}" class="portal-nav-link ${activeKey === item.key ? 'active' : ''}">
              ${icon(item.ic)}
              <span>${escapeHTML(item.label)}</span>
            </a>
          `
            )
            .join('')}
        </nav>
        <div class="portal-sidebar-foot">
          <a href="${resolvePath('index.html')}" class="portal-nav-link">${icon('home')} <span>School Website</span></a>
          <button type="button" id="parent-logout-btn" class="portal-nav-link" style="width:100%;background:none;border:none;cursor:pointer;text-align:left;">
            ${icon('logout')} <span>Logout</span>
          </button>
        </div>
      </aside>
    `;

    const existingContent = document.getElementById('portal-page-content');
    const contentHtml = existingContent ? existingContent.innerHTML : '';

    mount.innerHTML = `
      <div class="portal-shell">
        ${sidebarHtml}
        <div class="portal-main">
          <header class="portal-topbar">
            <div class="portal-topbar-left">
              <button type="button" class="portal-sidebar-toggle" id="portal-sidebar-toggle" aria-label="Toggle Menu">${icon('menu')}</button>
              <h1 class="portal-page-title">${escapeHTML(pageTitle)}</h1>
            </div>
            <div class="portal-user-chip">
              <div style="text-align:right;">
                <div style="font-size:0.85rem;font-weight:600;color:var(--color-primary);">${escapeHTML(student ? student.name : 'Student')}</div>
                <div style="font-size:0.75rem;color:var(--color-text-muted);">${escapeHTML(student ? `${student.class} · Sec ${student.section}` : '')}</div>
              </div>
              <div class="portal-avatar">${escapeHTML(initials)}</div>
            </div>
          </header>
          <main class="portal-content" id="portal-dynamic-main">
            <div class="demo-notice">
              <strong>Demo Parent Portal:</strong> Sample student records and demonstration fee payment workflows are shown below. Production portals require secure server-side authentication and payment gateway integration.
            </div>
            ${contentHtml}
          </main>
        </div>
      </div>
    `;

    if (existingContent) existingContent.remove();

    const toggleBtn = document.getElementById('portal-sidebar-toggle');
    const sidebar = document.getElementById('portal-sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    }

    const logoutBtn = document.getElementById('parent-logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  }

  function initParentLogin() {
    const form = document.getElementById('parent-login-form');
    if (!form) return;

    const idInput = document.getElementById('parent-id');
    const passInput = document.getElementById('parent-password');
    const toggleBtn = document.getElementById('toggle-parent-pass');
    const forgotBtn = document.getElementById('parent-forgot-btn');
    const alertEl = document.getElementById('parent-login-alert');
    const creds = OCS.getConfig().demoCredentials.parent;

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        toggleBtn.textContent = isPass ? 'Hide' : 'Show';
      });
    }

    if (forgotBtn) {
      forgotBtn.addEventListener('click', () => {
        OCS.Components.showModal({
          title: 'Reset Parent Portal Password (Demo)',
          bodyHtml: `
            <p>In the demonstration environment, use the documented demo credentials:</p>
            <div style="padding:0.9rem;background:var(--color-bg-light);border:1px solid var(--color-border);border-radius:6px;font-size:0.9rem;">
              <div><strong>Student / Parent ID:</strong> <code>${OCS.Utils.escapeHTML(creds.studentId)}</code></div>
              <div><strong>Password:</strong> <code>${OCS.Utils.escapeHTML(creds.password)}</code></div>
            </div>
            <p style="margin-top:0.85rem;font-size:0.85rem;color:var(--color-text-muted);">
              In production, password recovery will dispatch a secure reset link via Flask backend email verification.
            </p>
          `,
        });
      });
    }

    const fillDemoBtn = document.getElementById('fill-parent-demo');
    if (fillDemoBtn) {
      fillDemoBtn.addEventListener('click', () => {
        idInput.value = creds.studentId;
        passInput.value = creds.password;
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = idInput.value.trim();
      const passVal = passInput.value.trim();
      const remember = document.getElementById('parent-remember')?.checked;

      const students = OCS.Storage.getAll('students');
      const matched = students.find((s) => s.id.toLowerCase() === idVal.toLowerCase());

      if ((idVal === creds.studentId || matched) && passVal === creds.password) {
        setSession(matched ? matched.id : creds.studentId, remember);
        global.location.href = OCS.Utils.resolvePath('parent/dashboard.html');
      } else {
        if (alertEl) {
          alertEl.className = 'form-alert error show';
          alertEl.textContent = `Invalid demo credentials. Try ID "${creds.studentId}" and password "${creds.password}".`;
        }
      }
    });
  }

  function initParentDashboard() {
    const mount = document.getElementById('parent-dashboard-view');
    if (!mount) return;

    const student = getCurrentStudent();
    const attendance = OCS.Storage.getAll('attendance');
    const fees = OCS.Storage.getAll('fees');
    const notices = OCS.Storage.getAll('notices').filter((n) => n.published !== false).slice(0, 3);
    const events = OCS.Storage.getAll('events').slice(0, 2);
    const assignments = OCS.Storage.getAll('assignments');

    const totalFee = fees.reduce((s, f) => s + Number(f.totalAmount || 0), 0);
    const paidFee = fees.reduce((s, f) => s + Number(f.paidAmount || 0), 0);
    const pendingFee = totalFee - paidFee;
    const attPct = attendance.totalWorkingDays
      ? ((attendance.daysPresent / attendance.totalWorkingDays) * 100).toFixed(1)
      : '0.0';

    const { escapeHTML, formatCurrency, formatDate, resolvePath } = OCS.Utils;

    mount.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Student ID &amp; Class</div>
          <div class="kpi-value" style="font-size:1.15rem;">${escapeHTML(student.id)}</div>
          <div class="kpi-sub">${escapeHTML(student.class)} · Section ${escapeHTML(student.section)} (Roll ${escapeHTML(student.rollNo)})</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Attendance Percentage</div>
          <div class="kpi-value">${attPct}%</div>
          <div class="kpi-sub">${attendance.daysPresent} of ${attendance.totalWorkingDays} working days</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Fee Paid / Pending</div>
          <div class="kpi-value">${formatCurrency(pendingFee)}</div>
          <div class="kpi-sub">Pending (${formatCurrency(paidFee)} paid of ${formatCurrency(totalFee)})</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Pending Assignments</div>
          <div class="kpi-value">${assignments.filter((a) => a.status === 'Pending').length}</div>
          <div class="kpi-sub">${assignments.length} total assigned tasks</div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div class="card">
          <h3 style="margin-bottom:1rem;">Student Profile Summary</h3>
          <div class="review-grid">
            <div class="review-row"><span>Student Name</span><strong>${escapeHTML(student.name)}</strong></div>
            <div class="review-row"><span>Parent / Guardian</span><strong>${escapeHTML(student.parentName)}</strong></div>
            <div class="review-row"><span>Date of Birth</span><strong>${formatDate(student.dob)}</strong></div>
            <div class="review-row"><span>Registered Mobile</span><strong>${escapeHTML(student.phone)}</strong></div>
            <div class="review-row"><span>Email</span><strong>${escapeHTML(student.email)}</strong></div>
            <div class="review-row"><span>Academic Status</span><strong>${escapeHTML(student.status)}</strong></div>
          </div>
          <div style="margin-top:1.15rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="${resolvePath('parent/fee-details.html')}" class="btn btn-primary btn-sm">Manage Fees</a>
            <a href="${resolvePath('parent/results.html')}" class="btn btn-outline btn-sm">View Report Card</a>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:1rem;">Monthly Attendance Overview</h3>
          <div style="height:220px;"><canvas id="parent-dash-att-chart"></canvas></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;">Latest School Notices</h3>
            <a href="${resolvePath('pages/notices.html')}" class="card-link">View All</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            ${notices
              .map(
                (n) => `
              <div style="padding-bottom:0.75rem;border-bottom:1px solid var(--color-border-subtle);">
                <div style="font-size:0.78rem;color:var(--color-text-muted);">${escapeHTML(n.category)} · ${formatDate(n.date)}</div>
                <a href="${resolvePath('pages/notice-details.html')}?id=${encodeURIComponent(n.id)}" style="font-weight:600;color:var(--color-primary);">${escapeHTML(n.title)}</a>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;">Upcoming Events</h3>
            <a href="${resolvePath('parent/assignments.html')}" class="card-link">Homework</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            ${events
              .map(
                (e) => `
              <div style="padding-bottom:0.75rem;border-bottom:1px solid var(--color-border-subtle);">
                <div style="font-size:0.78rem;color:var(--color-text-muted);">${escapeHTML(e.category)} · ${formatDate(e.date)}</div>
                <strong style="color:var(--color-primary);">${escapeHTML(e.title)}</strong>
                <div style="font-size:0.85rem;color:var(--color-text-muted);">${escapeHTML(e.venue)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    OCS.Charts.renderAttendanceChart('parent-dash-att-chart', attendance.monthly || []);
  }

  function initParentAttendance() {
    const mount = document.getElementById('parent-attendance-view');
    if (!mount) return;
    const att = OCS.Storage.getAll('attendance');
    const pct = att.totalWorkingDays ? ((att.daysPresent / att.totalWorkingDays) * 100).toFixed(1) : '0.0';

    mount.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Total Working Days</div>
          <div class="kpi-value">${att.totalWorkingDays}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Days Present</div>
          <div class="kpi-value" style="color:var(--color-success);">${att.daysPresent}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Days Absent</div>
          <div class="kpi-value" style="color:var(--color-danger);">${att.daysAbsent}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Attendance Percentage</div>
          <div class="kpi-value">${pct}%</div>
        </div>
      </div>
      <div class="card" style="margin-bottom:1.5rem;">
        <h3 style="margin-bottom:1rem;">Monthly Attendance Chart</h3>
        <div class="chart-box"><canvas id="parent-att-page-chart"></canvas></div>
      </div>
      <div class="card">
        <h3 style="margin-bottom:1rem;">Monthly Attendance Breakdown</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Month</th><th class="text-right">Working Days</th><th class="text-right">Present</th><th class="text-right">Percentage</th></tr>
            </thead>
            <tbody>
              ${(att.monthly || [])
                .map(
                  (m) => `
                <tr>
                  <td><strong>${OCS.Utils.escapeHTML(m.month)}</strong></td>
                  <td class="text-right tabular-nums">${m.working}</td>
                  <td class="text-right tabular-nums">${m.present}</td>
                  <td class="text-right tabular-nums">${((m.present / m.working) * 100).toFixed(1)}%</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    OCS.Charts.renderAttendanceChart('parent-att-page-chart', att.monthly || []);
  }

  function initParentFees() {
    const mount = document.getElementById('parent-fees-view');
    if (!mount) return;

    function render() {
      const fees = OCS.Storage.getAll('fees');
      const total = fees.reduce((s, f) => s + Number(f.totalAmount || 0), 0);
      const paid = fees.reduce((s, f) => s + Number(f.paidAmount || 0), 0);
      const pending = total - paid;
      const nextDue = fees.find((f) => f.status !== 'Paid');
      const { escapeHTML, formatCurrency, formatDate } = OCS.Utils;

      mount.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Total Annual Fee</div><div class="kpi-value">${formatCurrency(total)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Paid Amount</div><div class="kpi-value" style="color:var(--color-success);">${formatCurrency(paid)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Pending Amount</div><div class="kpi-value" style="color:var(--color-warning);">${formatCurrency(pending)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Next Due Date</div><div class="kpi-value" style="font-size:1.15rem;">${nextDue ? formatDate(nextDue.dueDate) : 'All Cleared'}</div></div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:1rem;">Fee Installment Schedule (Demo Interface)</h3>
          <p style="font-size:0.875rem;color:var(--color-text-muted);margin-bottom:1rem;">
            Notice: This is a demonstration fee interface. No real financial transaction occurs, and no card details are collected or stored. Production deployments integrate Razorpay or a verified gateway via secure backend endpoints.
          </p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Term</th>
                  <th class="text-right">Total Fee</th>
                  <th class="text-right">Paid</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th class="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                ${fees
                  .map(
                    (f) => `
                  <tr>
                    <td><strong>${escapeHTML(f.term)}</strong></td>
                    <td class="text-right tabular-nums">${formatCurrency(f.totalAmount)}</td>
                    <td class="text-right tabular-nums">${formatCurrency(f.paidAmount)}</td>
                    <td class="tabular-nums">${formatDate(f.dueDate)}</td>
                    <td><span class="status-label ${f.status === 'Paid' ? 'status-success' : 'status-warning'}">${escapeHTML(f.status)}</span></td>
                    <td class="text-right">
                      ${
                        f.status === 'Paid'
                          ? `<button type="button" class="btn btn-outline btn-xs js-view-receipt" data-id="${escapeHTML(f.id)}">Receipt</button>`
                          : `<button type="button" class="btn btn-primary btn-xs js-pay-demo" data-id="${escapeHTML(f.id)}">Pay Now (Demo)</button>`
                      }
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      mount.querySelectorAll('.js-pay-demo').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const fee = OCS.Storage.getById('fees', id);
          if (!fee) return;

          const modal = OCS.Components.showModal({
            title: 'Demo Payment Gateway Simulation',
            bodyHtml: `
              <div class="demo-notice" style="margin-bottom:1rem;">
                <strong>Demonstration Only:</strong> Do not enter real bank or card credentials. Clicking "Simulate Successful Payment" marks this demo installment as paid.
              </div>
              <div class="review-grid" style="margin-bottom:1rem;">
                <div class="review-row"><span>Installment</span><strong>${escapeHTML(fee.term)}</strong></div>
                <div class="review-row"><span>Amount Payable</span><strong>${formatCurrency(fee.totalAmount - fee.paidAmount)}</strong></div>
              </div>
              <div class="form-group">
                <label class="form-label" for="demo-pay-mode">Select Demo Payment Mode</label>
                <select id="demo-pay-mode" class="form-control">
                  <option value="Demo UPI Simulation">Demo UPI Simulation</option>
                  <option value="Demo NetBanking Simulation">Demo NetBanking Simulation</option>
                  <option value="Razorpay Sandbox (Future Backend)">Razorpay Sandbox (Future Backend)</option>
                </select>
              </div>
            `,
            footerHtml: `
              <button type="button" class="btn btn-outline btn-sm js-cancel-pay">Cancel</button>
              <button type="button" class="btn btn-primary btn-sm js-confirm-pay">Simulate Successful Payment</button>
            `,
          });

          modal.backdrop.querySelector('.js-cancel-pay').addEventListener('click', modal.close);
          modal.backdrop.querySelector('.js-confirm-pay').addEventListener('click', () => {
            const mode = modal.backdrop.querySelector('#demo-pay-mode').value;
            OCS.Storage.update('fees', id, {
              paidAmount: fee.totalAmount,
              paidDate: new Date().toISOString().slice(0, 10),
              receiptNo: OCS.Utils.generateId('OCS-RCP'),
              paymentMethod: mode,
              status: 'Paid',
            });
            modal.close();
            OCS.Components.showToast('Demo payment recorded and receipt generated.', 'success');
            render();
          });
        });
      });

      mount.querySelectorAll('.js-view-receipt').forEach((btn) => {
        btn.addEventListener('click', () => showReceiptModal(btn.getAttribute('data-id')));
      });
    }

    render();
  }

  function showReceiptModal(feeId) {
    const fee = OCS.Storage.getById('fees', feeId);
    const student = getCurrentStudent();
    const cfg = OCS.getConfig();
    if (!fee) return;

    const { escapeHTML, formatCurrency, formatDate } = OCS.Utils;
    const modal = OCS.Components.showModal({
      title: `Fee Receipt — ${fee.receiptNo || fee.id}`,
      bodyHtml: `
        <div id="printable-receipt">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--color-primary);padding-bottom:0.75rem;margin-bottom:1rem;">
            <div>
              <strong style="font-size:1.05rem;color:var(--color-primary);">${escapeHTML(cfg.schoolName)}</strong>
              <div style="font-size:0.78rem;color:var(--color-text-muted);">${escapeHTML(cfg.address)}</div>
            </div>
            <div style="text-align:right;font-size:0.8rem;">
              <div><strong>Receipt No:</strong> ${escapeHTML(fee.receiptNo)}</div>
              <div><strong>Date:</strong> ${formatDate(fee.paidDate)}</div>
            </div>
          </div>
          <div class="review-grid" style="margin-bottom:1rem;">
            <div class="review-row"><span>Student Name</span><strong>${escapeHTML(student.name)}</strong></div>
            <div class="review-row"><span>Student ID</span><strong>${escapeHTML(student.id)}</strong></div>
            <div class="review-row"><span>Class &amp; Section</span><strong>${escapeHTML(student.class)} - ${escapeHTML(student.section)}</strong></div>
            <div class="review-row"><span>Payment Method</span><strong>${escapeHTML(fee.paymentMethod)}</strong></div>
            <div class="review-row"><span>Fee Term</span><strong>${escapeHTML(fee.term)}</strong></div>
            <div class="review-row"><span>Amount Paid</span><strong>${formatCurrency(fee.paidAmount)}</strong></div>
          </div>
          <div style="font-size:0.78rem;color:var(--color-text-muted);">Sample Demonstration Fee Receipt — Generated by Parent Portal</div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline btn-sm js-dl-rcp">Download Receipt</button>
        <button type="button" class="btn btn-navy btn-sm js-print-rcp">Print Receipt</button>
      `,
    });

    modal.backdrop.querySelector('.js-print-rcp').addEventListener('click', () => global.print());
    modal.backdrop.querySelector('.js-dl-rcp').addEventListener('click', () => {
      const txt = [
        `${cfg.schoolName} — FEE RECEIPT (SAMPLE)`,
        `Receipt No: ${fee.receiptNo} | Date: ${fee.paidDate}`,
        `Student: ${student.name} (${student.id}) | Class: ${student.class}-${student.section}`,
        `Term: ${fee.term}`,
        `Amount Paid: ${formatCurrency(fee.paidAmount)} via ${fee.paymentMethod}`,
      ].join('\n');
      OCS.Utils.downloadTextDocument(`${fee.receiptNo || fee.id}.txt`, txt);
    });
  }

  function initParentPaymentHistory() {
    const mount = document.getElementById('parent-history-view');
    if (!mount) return;
    const paid = OCS.Storage.getAll('fees').filter((f) => f.status === 'Paid');
    const { escapeHTML, formatCurrency, formatDate } = OCS.Utils;

    mount.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:1rem;">Completed Fee Payments</h3>
        ${
          paid.length
            ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Receipt No</th><th>Term</th><th>Paid Date</th><th>Method</th><th class="text-right">Amount</th><th class="text-right">Receipt</th></tr>
              </thead>
              <tbody>
                ${paid
                  .map(
                    (f) => `
                  <tr>
                    <td class="tabular-nums"><strong>${escapeHTML(f.receiptNo)}</strong></td>
                    <td>${escapeHTML(f.term)}</td>
                    <td class="tabular-nums">${formatDate(f.paidDate)}</td>
                    <td>${escapeHTML(f.paymentMethod)}</td>
                    <td class="text-right tabular-nums">${formatCurrency(f.paidAmount)}</td>
                    <td class="text-right"><button type="button" class="btn btn-outline btn-xs js-view-receipt" data-id="${escapeHTML(f.id)}">View / Download</button></td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
            : `<div class="empty-state"><h4>No Completed Payments Yet</h4><p>Visit Fee Details to pay pending installments.</p></div>`
        }
      </div>
    `;

    mount.querySelectorAll('.js-view-receipt').forEach((btn) => {
      btn.addEventListener('click', () => showReceiptModal(btn.getAttribute('data-id')));
    });
  }

  function initParentResults() {
    const mount = document.getElementById('parent-results-view');
    if (!mount) return;
    const student = getCurrentStudent();
    const results = OCS.Storage.getAll('results');
    const res =
      results.find((r) => r.studentName.includes(student.name.split(' ')[0])) || results[0];

    if (!res) {
      mount.innerHTML = `<div class="empty-state"><h4>No Published Report Cards</h4></div>`;
      return;
    }

    const { escapeHTML } = OCS.Utils;
    mount.innerHTML = `
      <div class="print-header">
        <div><strong>Origin Central School</strong><br/><small>Academic Report Card (Sample)</small></div>
        <div>Academic Year: ${escapeHTML(res.year)}</div>
      </div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem;">
          <div>
            <h3 style="margin-bottom:0.2rem;">${escapeHTML(res.examName)}</h3>
            <div style="font-size:0.875rem;color:var(--color-text-muted);">${escapeHTML(student.name)} · ${escapeHTML(student.class)} · Roll No: ${escapeHTML(student.rollNo)}</div>
          </div>
          <div style="display:flex;gap:0.65rem;" class="no-print">
            <button type="button" class="btn btn-outline btn-sm" id="dl-report-card">Download Report Card</button>
            <button type="button" class="btn btn-navy btn-sm" id="print-report-card">Print Report Card</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Subject</th><th class="text-right">Maximum Marks</th><th class="text-right">Obtained Marks</th><th class="text-right">Grade</th></tr>
            </thead>
            <tbody>
              ${(res.subjects || [])
                .map(
                  (s) => `
                <tr>
                  <td><strong>${escapeHTML(s.name)}</strong></td>
                  <td class="text-right tabular-nums">${s.max}</td>
                  <td class="text-right tabular-nums">${s.obtained}</td>
                  <td class="text-right">${escapeHTML(s.grade)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div style="margin-top:1.25rem;display:flex;justify-content:space-between;align-items:center;padding:1rem;background:var(--color-bg-light);border-radius:6px;">
          <div><strong>Overall Percentage:</strong> <span class="tabular-nums">${escapeHTML(res.percentage)}%</span></div>
          <div><strong>Final Grade:</strong> ${escapeHTML(res.grade)}</div>
        </div>
      </div>
    `;

    document.getElementById('print-report-card').addEventListener('click', () => global.print());
    document.getElementById('dl-report-card').addEventListener('click', () => {
      const txt = [
        `ORIGIN CENTRAL SCHOOL — REPORT CARD (SAMPLE)`,
        `Student: ${student.name} (${student.id}) | Class: ${student.class}`,
        `Exam: ${res.examName} (${res.year})`,
        ...(res.subjects || []).map((s) => `${s.name}: ${s.obtained}/${s.max} (${s.grade})`),
        `Overall: ${res.percentage}% | Grade: ${res.grade}`,
      ].join('\n');
      OCS.Utils.downloadTextDocument(`ReportCard_${student.id}.txt`, txt);
      OCS.Components.showToast('Report card downloaded.', 'success');
    });
  }

  function initParentAssignments() {
    const mount = document.getElementById('parent-assignments-view');
    if (!mount) return;

    function render() {
      const list = OCS.Storage.getAll('assignments');
      const { escapeHTML, formatDate } = OCS.Utils;

      mount.innerHTML = `
        <div class="grid-2">
          ${list
            .map(
              (hw) => `
            <article class="card">
              <div class="card-meta">
                <span>${escapeHTML(hw.subject)}</span>
                <span aria-hidden="true">&middot;</span>
                <span>Due ${formatDate(hw.dueDate)}</span>
              </div>
              <h3 class="card-title">${escapeHTML(hw.title)}</h3>
              <p class="card-desc">${escapeHTML(hw.description)}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;padding-top:0.85rem;border-top:1px solid var(--color-border-subtle);">
                <span class="status-label ${hw.status === 'Submitted' ? 'status-success' : 'status-warning'}">${escapeHTML(hw.status)}</span>
                <button type="button" class="btn btn-outline btn-xs js-toggle-hw" data-id="${escapeHTML(hw.id)}">
                  ${hw.status === 'Submitted' ? 'Mark Pending' : 'Mark Submitted'}
                </button>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `;

      mount.querySelectorAll('.js-toggle-hw').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const item = OCS.Storage.getById('assignments', id);
          if (!item) return;
          const next = item.status === 'Submitted' ? 'Pending' : 'Submitted';
          OCS.Storage.update('assignments', id, { status: next });
          OCS.Components.showToast(`Assignment marked as ${next}.`, 'success');
          render();
        });
      });
    }

    render();
  }

  function initParentProfile() {
    const mount = document.getElementById('parent-profile-view');
    if (!mount) return;
    const student = getCurrentStudent();
    const messages = OCS.Storage.getAll('teacherMessages');
    const { escapeHTML, formatDate } = OCS.Utils;

    mount.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-bottom:1rem;">Profile &amp; Contact Settings</h3>
          <form id="parent-profile-form">
            <div class="form-group" style="margin-bottom:1rem;">
              <label class="form-label">Parent / Guardian Name</label>
              <input type="text" name="parentName" class="form-control" value="${escapeHTML(student.parentName)}" required />
            </div>
            <div class="form-group" style="margin-bottom:1rem;">
              <label class="form-label">Mobile Number</label>
              <input type="text" name="phone" class="form-control" data-validate="phone" value="${escapeHTML(student.phone)}" required />
            </div>
            <div class="form-group" style="margin-bottom:1rem;">
              <label class="form-label">Email Address</label>
              <input type="email" name="email" class="form-control" value="${escapeHTML(student.email)}" required />
            </div>
            <div class="form-group" style="margin-bottom:1.25rem;">
              <label class="form-label">Residential Address</label>
              <textarea name="address" class="form-control" required>${escapeHTML(student.address)}</textarea>
            </div>
            <button type="submit" class="btn btn-primary">Save Profile Changes</button>
          </form>
        </div>

        <div class="card">
          <h3 style="margin-bottom:1rem;">Teacher Communication</h3>
          <form id="teacher-msg-form" style="margin-bottom:1.5rem;">
            <div class="form-group" style="margin-bottom:0.85rem;">
              <label class="form-label">Subject</label>
              <input type="text" name="subject" class="form-control" placeholder="e.g. Leave request or academic query" required />
            </div>
            <div class="form-group" style="margin-bottom:0.85rem;">
              <label class="form-label">Message to Class Teacher</label>
              <textarea name="body" class="form-control" placeholder="Write your note..." required></textarea>
            </div>
            <button type="submit" class="btn btn-navy btn-sm">Send Message</button>
          </form>

          <h4 style="margin-bottom:0.75rem;">Recent Messages</h4>
          <div id="teacher-msg-list" style="display:flex;flex-direction:column;gap:0.75rem;">
            ${messages
              .map(
                (m) => `
              <div style="padding:0.85rem;background:var(--color-bg-light);border:1px solid var(--color-border);border-radius:6px;font-size:0.85rem;">
                <div style="color:var(--color-text-muted);font-size:0.75rem;">${formatDate(m.date)} · ${escapeHTML(m.to)}</div>
                <strong>${escapeHTML(m.subject)}</strong>
                <p style="margin:0.35rem 0;">${escapeHTML(m.body)}</p>
                ${m.reply ? `<div style="color:var(--color-secondary);font-size:0.82rem;"><strong>Teacher Reply:</strong> ${escapeHTML(m.reply)}</div>` : ''}
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('parent-profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(e.target)) return;
      const fd = new FormData(e.target);
      OCS.Storage.update('students', student.id, {
        parentName: String(fd.get('parentName')).trim(),
        phone: String(fd.get('phone')).trim(),
        email: String(fd.get('email')).trim(),
        address: String(fd.get('address')).trim(),
      });
      OCS.Components.showToast('Parent profile updated in demo storage.', 'success');
    });

    document.getElementById('teacher-msg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(e.target)) return;
      const fd = new FormData(e.target);
      OCS.Storage.add('teacherMessages', {
        id: OCS.Utils.generateId('MSG'),
        date: new Date().toISOString().slice(0, 10),
        from: `Parent (${student.parentName})`,
        to: `Class Teacher (${student.class}-${student.section})`,
        subject: String(fd.get('subject')).trim(),
        body: String(fd.get('body')).trim(),
        reply: '',
      });
      OCS.Components.showToast('Message sent to class teacher.', 'success');
      initParentProfile();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initParentLogin();
    const pageKey = document.body.getAttribute('data-parent-page');
    const titleMap = {
      dashboard: 'Parent Dashboard',
      attendance: 'Student Attendance',
      fees: 'Fee Details & Payment',
      history: 'Fee Payment History',
      results: 'Examination Results',
      assignments: 'Homework & Assignments',
      profile: 'Profile & Teacher Communication',
    };
    if (pageKey) {
      renderParentShell(titleMap[pageKey] || 'Parent Portal', pageKey);
      if (pageKey === 'dashboard') initParentDashboard();
      if (pageKey === 'attendance') initParentAttendance();
      if (pageKey === 'fees') initParentFees();
      if (pageKey === 'history') initParentPaymentHistory();
      if (pageKey === 'results') initParentResults();
      if (pageKey === 'assignments') initParentAssignments();
      if (pageKey === 'profile') initParentProfile();
    }
  });
})(window);
