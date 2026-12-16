/**
 * Origin Central School — Admin Dashboard & CRUD Management Controller (Demo Mode)
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});
  const ADMIN_SESSION_KEY = 'ocs_admin_session_v1';

  function getSession() {
    try {
      const raw = global.sessionStorage.getItem(ADMIN_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function logout() {
    global.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    global.location.href = OCS.Utils.resolvePath('admin/login.html');
  }

  function requireAdmin() {
    if (!getSession()) {
      global.location.href = OCS.Utils.resolvePath('admin/login.html');
      return false;
    }
    return true;
  }

  function renderAdminShell(pageTitle, activeKey) {
    const mount = document.getElementById('admin-shell-mount');
    if (!mount) return false;
    if (!requireAdmin()) return false;

    const cfg = OCS.getConfig();
    const { escapeHTML, resolvePath, icon } = OCS.Utils;
    const todayStr = new Date().toLocaleDateString('en-IN', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const enquiries = OCS.Storage.getAll('enquiries').filter((e) => e.status === 'New').length;
    const pendingApps = OCS.Storage.getAll('admissions').filter((a) => a.status === 'Pending').length;
    const notifCount = enquiries + pendingApps;

    const navGroups = [
      {
        heading: 'Overview',
        items: [{ key: 'dashboard', label: 'Dashboard', href: 'admin/dashboard.html', ic: 'layout' }],
      },
      {
        heading: 'Admissions & Students',
        items: [
          { key: 'students', label: 'Students', href: 'admin/students.html', ic: 'users' },
          { key: 'admissions', label: 'Admissions', href: 'admin/admissions.html', ic: 'fileText' },
          { key: 'enquiries', label: 'Admission Enquiries', href: 'admin/enquiries.html', ic: 'messageCircle' },
          { key: 'fees', label: 'Fee Management', href: 'admin/fees.html', ic: 'creditCard' },
        ],
      },
      {
        heading: 'Academics & Staff',
        items: [
          { key: 'faculty', label: 'Faculty', href: 'admin/faculty.html', ic: 'award' },
          { key: 'results', label: 'Results', href: 'admin/results.html', ic: 'trophy' },
          { key: 'vacancies', label: 'Vacancies', href: 'admin/vacancies.html', ic: 'briefcase' },
          { key: 'job-applications', label: 'Job Applications', href: 'admin/job-applications.html', ic: 'fileText' },
        ],
      },
      {
        heading: 'Communication & Site',
        items: [
          { key: 'notices', label: 'Notices', href: 'admin/notices.html', ic: 'bell' },
          { key: 'events', label: 'Events', href: 'admin/events.html', ic: 'calendar' },
          { key: 'gallery', label: 'Gallery', href: 'admin/gallery.html', ic: 'image' },
          { key: 'settings', label: 'Website Settings', href: 'admin/settings.html', ic: 'settings' },
        ],
      },
    ];

    const navHtml = navGroups
      .map(
        (g) => `
        <div class="admin-nav-group">${escapeHTML(g.heading)}</div>
        ${g.items
          .map(
            (i) => `
          <a href="${resolvePath(i.href)}" class="admin-nav-link ${activeKey === i.key ? 'active' : ''}">
            ${icon(i.ic)}
            <span>${escapeHTML(i.label)}</span>
          </a>
        `
          )
          .join('')}
      `
      )
      .join('');

    const contentSource = document.getElementById('admin-page-content');
    const contentHtml = contentSource ? contentSource.innerHTML : '';

    mount.innerHTML = `
      <div class="admin-shell">
        <aside class="admin-sidebar" id="admin-sidebar">
          <div class="admin-brand">
            <img src="${resolvePath(cfg.logoPath)}" alt="${escapeHTML(cfg.schoolName)} Logo" />
            <div>
              <strong>${escapeHTML(cfg.schoolName)}</strong>
              <span>Admin Console (Demo)</span>
            </div>
          </div>
          <nav class="admin-nav" aria-label="Admin Navigation">
            ${navHtml}
            <div class="admin-nav-group">Portals</div>
            <a href="${resolvePath('parent/parent-login.html')}" class="admin-nav-link">${icon('users')} <span>Parent Portal</span></a>
            <a href="${resolvePath('index.html')}" class="admin-nav-link">${icon('home')} <span>Public Website</span></a>
            <button type="button" id="admin-logout-btn" class="admin-nav-link" style="width:100%;background:none;border:none;cursor:pointer;text-align:left;color:rgba(255,255,255,0.85);">
              ${icon('logout')} <span>Logout</span>
            </button>
          </nav>
        </aside>

        <div class="admin-main">
          <header class="admin-topbar">
            <div class="admin-topbar-left">
              <button type="button" class="portal-sidebar-toggle" id="admin-sidebar-toggle" aria-label="Toggle Sidebar">${icon('menu')}</button>
              <h1 class="portal-page-title">${escapeHTML(pageTitle)}</h1>
            </div>
            <div class="admin-topbar-right">
              <div class="admin-search-box">
                ${icon('search')}
                <input type="search" id="admin-global-search" placeholder="Quick jump (e.g. students, notices)..." aria-label="Admin quick jump" />
              </div>
              <span class="admin-date-text tabular-nums">${escapeHTML(todayStr)}</span>
              <button type="button" class="admin-icon-btn" id="admin-notif-btn" aria-label="Notifications">
                ${icon('bell')}
                <span class="admin-notif-count">${notifCount}</span>
              </button>
              <button type="button" class="btn btn-outline btn-xs" id="admin-profile-btn">Admin</button>
            </div>
          </header>

          <main class="admin-content">
            <div class="demo-notice">
              <strong>Demonstration Admin Dashboard:</strong> Changes persist locally in your browser's <code>localStorage</code>. Client-side login is for demonstration only; production deployments require Flask session authentication and MySQL persistence.
            </div>
            ${contentHtml}
          </main>
        </div>
      </div>
    `;

    if (contentSource) contentSource.remove();

    const toggleBtn = document.getElementById('admin-sidebar-toggle');
    const sidebar = document.getElementById('admin-sidebar');
    if (toggleBtn && sidebar) toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));

    document.getElementById('admin-logout-btn').addEventListener('click', logout);

    document.getElementById('admin-notif-btn').addEventListener('click', () => {
      OCS.Components.showModal({
        title: 'Pending Administrative Actions',
        bodyHtml: `
          <ul style="margin:0;padding-left:1.25rem;">
            <li><strong>${pendingApps}</strong> pending online admission application(s) awaiting review.</li>
            <li><strong>${enquiries}</strong> new admission enquiry message(s) awaiting follow-up.</li>
          </ul>
        `,
        footerHtml: `<a href="${resolvePath('admin/admissions.html')}" class="btn btn-primary btn-sm">Review Admissions</a>`,
      });
    });

    document.getElementById('admin-profile-btn').addEventListener('click', () => {
      OCS.Components.showModal({
        title: 'Administrator Session (Demo)',
        bodyHtml: `
          <p>Signed in as <strong>School Administrator (Demo)</strong>.</p>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1rem;">
            <a href="${resolvePath('admin/settings.html')}" class="btn btn-outline btn-sm">Website Settings</a>
            <button type="button" class="btn btn-danger btn-sm" id="reset-demo-btn">Reset All Demo Data</button>
          </div>
        `,
        footerHtml: `<button type="button" class="btn btn-navy btn-sm" id="modal-logout-btn">Logout</button>`,
      });
      document.getElementById('modal-logout-btn').addEventListener('click', logout);
      document.getElementById('reset-demo-btn').addEventListener('click', () => {
        OCS.Storage.resetDemoData();
        OCS.Components.showToast('Demo dataset restored to defaults.', 'success');
        setTimeout(() => global.location.reload(), 600);
      });
    });

    const quickSearch = document.getElementById('admin-global-search');
    if (quickSearch) {
      quickSearch.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const q = quickSearch.value.trim().toLowerCase();
        const routeMap = {
          student: 'admin/students.html',
          admission: 'admin/admissions.html',
          enquir: 'admin/enquiries.html',
          faculty: 'admin/faculty.html',
          teacher: 'admin/faculty.html',
          notice: 'admin/notices.html',
          result: 'admin/results.html',
          gallery: 'admin/gallery.html',
          event: 'admin/events.html',
          vacanc: 'admin/vacancies.html',
          job: 'admin/job-applications.html',
          fee: 'admin/fees.html',
          setting: 'admin/settings.html',
        };
        const match = Object.keys(routeMap).find((k) => q.includes(k));
        if (match) {
          global.location.href = resolvePath(routeMap[match]);
        } else {
          OCS.Components.showToast('Try searching: students, admissions, notices, faculty, fees, settings.', 'info');
        }
      });
    }

    return true;
  }

  function initAdminLogin() {
    const form = document.getElementById('admin-login-form');
    if (!form) return;
    const userInput = document.getElementById('admin-username');
    const passInput = document.getElementById('admin-password');
    const toggleBtn = document.getElementById('toggle-admin-pass');
    const alertEl = document.getElementById('admin-login-alert');
    const creds = OCS.getConfig().demoCredentials.admin;

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        toggleBtn.textContent = isPass ? 'Hide' : 'Show';
      });
    }

    const fillBtn = document.getElementById('fill-admin-demo');
    if (fillBtn) {
      fillBtn.addEventListener('click', () => {
        userInput.value = creds.username;
        passInput.value = creds.password;
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (userInput.value.trim() === creds.username && passInput.value.trim() === creds.password) {
        global.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ user: creds.username, at: Date.now() }));
        global.location.href = OCS.Utils.resolvePath('admin/dashboard.html');
      } else if (alertEl) {
        alertEl.className = 'form-alert error show';
        alertEl.textContent = `Invalid demo login. Use username "${creds.username}" and password "${creds.password}".`;
      }
    });
  }

  function initDashboardOverview() {
    const mount = document.getElementById('admin-dashboard-view');
    if (!mount) return;

    const students = OCS.Storage.getAll('students');
    const faculty = OCS.Storage.getAll('faculty');
    const admissions = OCS.Storage.getAll('admissions');
    const enquiries = OCS.Storage.getAll('enquiries');
    const notices = OCS.Storage.getAll('notices');
    const jobs = OCS.Storage.getAll('jobApplications');
    const { escapeHTML, formatDate, resolvePath } = OCS.Utils;

    mount.innerHTML = `
      <div class="admin-kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Students</div><div class="kpi-value">${students.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Total Faculty</div><div class="kpi-value">${faculty.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Applications</div><div class="kpi-value">${admissions.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Enquiries</div><div class="kpi-value">${enquiries.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Active Notices</div><div class="kpi-value">${notices.filter((n) => n.published !== false).length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Job Applicants</div><div class="kpi-value">${jobs.length}</div></div>
      </div>

      <div class="admin-charts-grid">
        <div class="card">
          <h3 style="margin-bottom:1rem;">Admissions &amp; Enquiries Funnel</h3>
          <div class="chart-box"><canvas id="admin-admissions-chart"></canvas></div>
        </div>
        <div class="card">
          <h3 style="margin-bottom:1rem;">Student Distribution by Wing</h3>
          <div class="chart-box"><canvas id="admin-students-chart"></canvas></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;">Recent Admission Applications</h3>
            <a href="${resolvePath('admin/admissions.html')}" class="card-link">Manage All</a>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Ref ID</th><th>Student</th><th>Class</th><th>Status</th></tr></thead>
              <tbody>
                ${admissions
                  .slice(0, 5)
                  .map(
                    (a) => `
                  <tr>
                    <td class="tabular-nums">${escapeHTML(a.id)}</td>
                    <td><strong>${escapeHTML(a.studentName)}</strong></td>
                    <td>${escapeHTML(a.applyingClass)}</td>
                    <td><span class="status-label ${a.status === 'Approved' ? 'status-success' : a.status === 'Rejected' ? 'status-danger' : 'status-info'}">${escapeHTML(a.status)}</span></td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <h3 style="margin:0;">Recent Admission Enquiries</h3>
            <a href="${resolvePath('admin/enquiries.html')}" class="card-link">View All</a>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Parent / Student</th><th>Class</th><th>Status</th></tr></thead>
              <tbody>
                ${enquiries
                  .slice(0, 5)
                  .map(
                    (eq) => `
                  <tr>
                    <td class="tabular-nums">${formatDate(eq.createdAt)}</td>
                    <td><strong>${escapeHTML(eq.parentName)}</strong><br/><small>${escapeHTML(eq.studentName)}</small></td>
                    <td>${escapeHTML(eq.applyingClass)}</td>
                    <td><span class="status-label status-info">${escapeHTML(eq.status)}</span></td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    OCS.Charts.renderAdminAdmissionsChart('admin-admissions-chart', admissions, enquiries);
    OCS.Charts.renderAdminStudentsChart('admin-students-chart', students);
  }

  /* ------------------------------------------------------------------------
     1. Student Management CRUD
     ------------------------------------------------------------------------ */
  function initStudentsAdmin() {
    const mount = document.getElementById('admin-students-view');
    if (!mount) return;
    let searchQ = '';
    let classFilter = 'All';

    function render() {
      const students = OCS.Storage.getAll('students');
      const filtered = students.filter((s) => {
        const matchQ =
          !searchQ ||
          s.name.toLowerCase().includes(searchQ) ||
          s.id.toLowerCase().includes(searchQ) ||
          s.parentName.toLowerCase().includes(searchQ);
        const matchCls = classFilter === 'All' || s.class === classFilter;
        return matchQ && matchCls;
      });
      const { escapeHTML } = OCS.Utils;

      mount.innerHTML = `
        <div class="card">
          <div class="toolbar-row">
            <div class="toolbar-filters">
              <input type="search" id="stu-search" class="form-control" style="width:240px;" placeholder="Search name, ID, parent..." value="${escapeHTML(searchQ)}" />
              <select id="stu-class-filter" class="form-control" style="width:170px;">
                <option value="All">All Classes</option>
                ${['Class V', 'Class VIII', 'Class IX', 'Class X', 'Class XII']
                  .map((c) => `<option value="${c}" ${classFilter === c ? 'selected' : ''}>${c}</option>`)
                  .join('')}
              </select>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="add-student-btn">+ Add Student</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Student ID</th><th>Name</th><th>Class &amp; Sec</th><th>Parent</th><th>Phone</th><th>Status</th><th class="text-right">Actions</th></tr>
              </thead>
              <tbody>
                ${
                  filtered.length
                    ? filtered
                        .map(
                          (s) => `
                    <tr>
                      <td class="tabular-nums">${escapeHTML(s.id)}</td>
                      <td><strong>${escapeHTML(s.name)}</strong></td>
                      <td>${escapeHTML(s.class)} - ${escapeHTML(s.section)}</td>
                      <td>${escapeHTML(s.parentName)}</td>
                      <td class="tabular-nums">${escapeHTML(s.phone)}</td>
                      <td><span class="status-label ${s.status === 'Active' ? 'status-success' : 'status-warning'}">${escapeHTML(s.status)}</span></td>
                      <td class="text-right">
                        <div class="action-btn-group">
                          <button type="button" class="btn btn-outline btn-xs js-edit-stu" data-id="${escapeHTML(s.id)}">Edit</button>
                          <button type="button" class="btn btn-danger btn-xs js-del-stu" data-id="${escapeHTML(s.id)}">Delete</button>
                        </div>
                      </td>
                    </tr>
                  `
                        )
                        .join('')
                    : `<tr><td colspan="7" class="text-center">No matching student records.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      document.getElementById('stu-search').addEventListener('input', (e) => {
        searchQ = e.target.value.trim().toLowerCase();
        render();
      });
      document.getElementById('stu-class-filter').addEventListener('change', (e) => {
        classFilter = e.target.value;
        render();
      });
      document.getElementById('add-student-btn').addEventListener('click', () => openStudentModal(null));
      mount.querySelectorAll('.js-edit-stu').forEach((b) =>
        b.addEventListener('click', () => openStudentModal(OCS.Storage.getById('students', b.getAttribute('data-id'))))
      );
      mount.querySelectorAll('.js-del-stu').forEach((b) =>
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-id');
          OCS.Components.showConfirmDialog({
            title: 'Delete Student Record',
            message: `Remove student ${id} from demo storage?`,
            confirmText: 'Delete',
            onConfirm: () => {
              OCS.Storage.remove('students', id);
              OCS.Components.showToast('Student deleted.', 'success');
              render();
            },
          });
        })
      );
    }

    function openStudentModal(student) {
      const { escapeHTML } = OCS.Utils;
      const isEdit = Boolean(student);
      const modal = OCS.Components.showModal({
        title: isEdit ? 'Edit Student Record' : 'Add New Student',
        bodyHtml: `
          <form id="stu-modal-form" class="form-grid">
            <div class="form-group"><label class="form-label">Student Name</label><input name="name" class="form-control" value="${escapeHTML(student ? student.name : '')}" required /></div>
            <div class="form-group"><label class="form-label">Class</label><input name="class" class="form-control" placeholder="e.g. Class X" value="${escapeHTML(student ? student.class : 'Class X')}" required /></div>
            <div class="form-group"><label class="form-label">Section</label><input name="section" class="form-control" value="${escapeHTML(student ? student.section : 'A')}" required /></div>
            <div class="form-group"><label class="form-label">Roll No</label><input name="rollNo" type="number" class="form-control" value="${escapeHTML(student ? student.rollNo : '1')}" required /></div>
            <div class="form-group"><label class="form-label">Parent Name</label><input name="parentName" class="form-control" value="${escapeHTML(student ? student.parentName : '')}" required /></div>
            <div class="form-group"><label class="form-label">Phone</label><input name="phone" class="form-control" data-validate="phone" value="${escapeHTML(student ? student.phone : '')}" required /></div>
            <div class="form-group"><label class="form-label">Email</label><input name="email" type="email" class="form-control" value="${escapeHTML(student ? student.email : '')}" /></div>
            <div class="form-group"><label class="form-label">Status</label>
              <select name="status" class="form-control">
                <option value="Active" ${student && student.status === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Inactive" ${student && student.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
          </form>
        `,
        footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-stu-btn">${isEdit ? 'Save Changes' : 'Create Student'}</button>`,
      });

      document.getElementById('save-stu-btn').addEventListener('click', () => {
        const form = document.getElementById('stu-modal-form');
        if (!OCS.Validation.validateContainer(form)) return;
        const fd = new FormData(form);
        const payload = {
          name: String(fd.get('name')).trim(),
          class: String(fd.get('class')).trim(),
          section: String(fd.get('section')).trim(),
          rollNo: Number(fd.get('rollNo')) || 1,
          parentName: String(fd.get('parentName')).trim(),
          phone: String(fd.get('phone')).trim(),
          email: String(fd.get('email')).trim(),
          status: String(fd.get('status')),
          dob: student ? student.dob : '2014-01-01',
          address: student ? student.address : 'Sample Address',
        };
        if (isEdit) {
          OCS.Storage.update('students', student.id, payload);
          OCS.Components.showToast('Student updated.', 'success');
        } else {
          OCS.Storage.add('students', { id: OCS.Utils.generateId('OCS-STU'), ...payload });
          OCS.Components.showToast('Student added.', 'success');
        }
        modal.close();
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     2. Admissions Management
     ------------------------------------------------------------------------ */
  function initAdmissionsAdmin() {
    const mount = document.getElementById('admin-admissions-view');
    if (!mount) return;
    let statusFilter = 'All';

    function render() {
      const list = OCS.Storage.getAll('admissions');
      const filtered = statusFilter === 'All' ? list : list.filter((a) => a.status === statusFilter);
      const { escapeHTML, formatDate } = OCS.Utils;

      mount.innerHTML = `
        <div class="card">
          <div class="toolbar-row">
            <div class="filter-tabs">
              ${['All', 'Pending', 'Under Review', 'Approved', 'Rejected']
                .map(
                  (st) => `<button type="button" class="filter-tab ${statusFilter === st ? 'active' : ''}" data-st="${st}">${st}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Application ID</th><th>Submitted</th><th>Student Name</th><th>Class</th><th>Parent &amp; Phone</th><th>Status</th><th class="text-right">Actions</th></tr></thead>
              <tbody>
                ${
                  filtered.length
                    ? filtered
                        .map(
                          (a) => `
                    <tr>
                      <td class="tabular-nums">${escapeHTML(a.id)}</td>
                      <td class="tabular-nums">${formatDate(a.submittedAt)}</td>
                      <td><strong>${escapeHTML(a.studentName)}</strong></td>
                      <td>${escapeHTML(a.applyingClass)}</td>
                      <td>${escapeHTML(a.fatherName)}<br/><small class="tabular-nums">${escapeHTML(a.phone)}</small></td>
                      <td><span class="status-label ${a.status === 'Approved' ? 'status-success' : a.status === 'Rejected' ? 'status-danger' : 'status-info'}">${escapeHTML(a.status)}</span></td>
                      <td class="text-right">
                        <div class="action-btn-group">
                          <button type="button" class="btn btn-outline btn-xs js-view-app" data-id="${escapeHTML(a.id)}">View</button>
                          <button type="button" class="btn btn-primary btn-xs js-st-app" data-id="${escapeHTML(a.id)}" data-st="Approved">Approve</button>
                          <button type="button" class="btn btn-danger btn-xs js-del-app" data-id="${escapeHTML(a.id)}">Delete</button>
                        </div>
                      </td>
                    </tr>
                  `
                        )
                        .join('')
                    : `<tr><td colspan="7" class="text-center">No admission applications in this view.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      mount.querySelectorAll('.filter-tab').forEach((t) =>
        t.addEventListener('click', () => {
          statusFilter = t.getAttribute('data-st');
          render();
        })
      );
      mount.querySelectorAll('.js-st-app').forEach((b) =>
        b.addEventListener('click', () => {
          OCS.Storage.update('admissions', b.getAttribute('data-id'), { status: b.getAttribute('data-st') });
          OCS.Components.showToast('Application status updated.', 'success');
          render();
        })
      );
      mount.querySelectorAll('.js-view-app').forEach((b) =>
        b.addEventListener('click', () => {
          const a = OCS.Storage.getById('admissions', b.getAttribute('data-id'));
          if (!a) return;
          const m = OCS.Components.showModal({
            title: `Application ${a.id}`,
            size: 'lg',
            bodyHtml: `
              <div class="review-grid" style="margin-bottom:1.25rem;">
                <div class="review-row"><span>Student Name</span><strong>${escapeHTML(a.studentName)}</strong></div>
                <div class="review-row"><span>Applying Class</span><strong>${escapeHTML(a.applyingClass)}</strong></div>
                <div class="review-row"><span>Date of Birth</span><strong>${escapeHTML(a.dob)}</strong></div>
                <div class="review-row"><span>Gender</span><strong>${escapeHTML(a.gender)}</strong></div>
                <div class="review-row"><span>Father / Mother</span><strong>${escapeHTML(a.fatherName)} / ${escapeHTML(a.motherName)}</strong></div>
                <div class="review-row"><span>Contact</span><strong>${escapeHTML(a.phone)} · ${escapeHTML(a.email)}</strong></div>
                <div class="review-row"><span>Address</span><strong>${escapeHTML(a.address)}, ${escapeHTML(a.city)} ${escapeHTML(a.pinCode)}</strong></div>
                <div class="review-row"><span>Previous School</span><strong>${escapeHTML(a.previousSchool)} (${escapeHTML(a.previousBoard)})</strong></div>
              </div>
              <div class="form-group">
                <label class="form-label">Update Application Status</label>
                <select id="app-status-select" class="form-control">
                  ${['Pending', 'Under Review', 'Approved', 'Rejected']
                    .map((st) => `<option value="${st}" ${a.status === st ? 'selected' : ''}>${st}</option>`)
                    .join('')}
                </select>
              </div>
            `,
            footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-app-st">Update Status</button>`,
          });
          document.getElementById('save-app-st').addEventListener('click', () => {
            OCS.Storage.update('admissions', a.id, { status: document.getElementById('app-status-select').value });
            m.close();
            OCS.Components.showToast('Application status saved.', 'success');
            render();
          });
        })
      );
      mount.querySelectorAll('.js-del-app').forEach((b) =>
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-id');
          OCS.Components.showConfirmDialog({
            title: 'Delete Test Record',
            message: `Delete application ${id}?`,
            onConfirm: () => {
              OCS.Storage.remove('admissions', id);
              render();
            },
          });
        })
      );
    }

    render();
  }

  /* ------------------------------------------------------------------------
     3. Enquiries Management
     ------------------------------------------------------------------------ */
  function initEnquiriesAdmin() {
    const mount = document.getElementById('admin-enquiries-view');
    if (!mount) return;
    let searchQ = '';

    function render() {
      const all = OCS.Storage.getAll('enquiries');
      const filtered = all.filter(
        (e) =>
          !searchQ ||
          e.parentName.toLowerCase().includes(searchQ) ||
          e.studentName.toLowerCase().includes(searchQ)
      );
      const { escapeHTML, formatDate } = OCS.Utils;

      mount.innerHTML = `
        <div class="card">
          <div class="toolbar-row">
            <input type="search" id="enq-search" class="form-control" style="width:260px;" placeholder="Search parent or student name..." value="${escapeHTML(searchQ)}" />
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Parent &amp; Student</th><th>Contact</th><th>Class</th><th>Message</th><th>Status</th><th class="text-right">Actions</th></tr></thead>
              <tbody>
                ${
                  filtered.length
                    ? filtered
                        .map(
                          (eq) => `
                    <tr>
                      <td class="tabular-nums">${formatDate(eq.createdAt)}</td>
                      <td><strong>${escapeHTML(eq.parentName)}</strong><br/><small>${escapeHTML(eq.studentName)}</small></td>
                      <td class="tabular-nums">${escapeHTML(eq.phone)}<br/><small>${escapeHTML(eq.email)}</small></td>
                      <td>${escapeHTML(eq.applyingClass)}</td>
                      <td style="max-width:240px;">${escapeHTML(eq.message)}</td>
                      <td>
                        <select class="form-control js-enq-status" data-id="${escapeHTML(eq.id)}" style="padding:0.3rem 0.5rem;font-size:0.8rem;">
                          ${['New', 'Contacted', 'Converted'].map((st) => `<option value="${st}" ${eq.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                        </select>
                      </td>
                      <td class="text-right">
                        <button type="button" class="btn btn-danger btn-xs js-del-enq" data-id="${escapeHTML(eq.id)}">Delete</button>
                      </td>
                    </tr>
                  `
                        )
                        .join('')
                    : `<tr><td colspan="7" class="text-center">No enquiries recorded.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      document.getElementById('enq-search').addEventListener('input', (e) => {
        searchQ = e.target.value.trim().toLowerCase();
        render();
      });
      mount.querySelectorAll('.js-enq-status').forEach((sel) =>
        sel.addEventListener('change', () => {
          OCS.Storage.update('enquiries', sel.getAttribute('data-id'), { status: sel.value });
          OCS.Components.showToast('Enquiry status updated.', 'success');
        })
      );
      mount.querySelectorAll('.js-del-enq').forEach((b) =>
        b.addEventListener('click', () => {
          OCS.Storage.remove('enquiries', b.getAttribute('data-id'));
          OCS.Components.showToast('Enquiry deleted.', 'success');
          render();
        })
      );
    }

    render();
  }

  /* ------------------------------------------------------------------------
     4. Faculty, Notices, Results, Gallery, Events, Vacancies, Jobs, Fees
     ------------------------------------------------------------------------ */
  function initSimpleCrudAdmin(config) {
    const mount = document.getElementById(config.mountId);
    if (!mount) return;

    function render() {
      const items = OCS.Storage.getAll(config.entity);
      mount.innerHTML = `
        <div class="card">
          <div class="toolbar-row">
            <h3 style="margin:0;">${OCS.Utils.escapeHTML(config.heading)} (${items.length})</h3>
            ${config.canAdd !== false ? `<button type="button" class="btn btn-primary btn-sm" id="crud-add-btn">+ Add New</button>` : ''}
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr>${config.headers.map((h) => `<th>${h}</th>`).join('')}<th class="text-right">Actions</th></tr></thead>
              <tbody>
                ${
                  items.length
                    ? items.map((item) => config.renderRow(item)).join('')
                    : `<tr><td colspan="${config.headers.length + 1}" class="text-center">No records available.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>
      `;

      const addBtn = document.getElementById('crud-add-btn');
      if (addBtn && config.openForm) addBtn.addEventListener('click', () => config.openForm(null, render));

      mount.querySelectorAll('.js-crud-edit').forEach((b) =>
        b.addEventListener('click', () => {
          const item = OCS.Storage.getById(config.entity, b.getAttribute('data-id'));
          if (item && config.openForm) config.openForm(item, render);
        })
      );
      mount.querySelectorAll('.js-crud-del').forEach((b) =>
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-id');
          OCS.Components.showConfirmDialog({
            title: 'Confirm Deletion',
            message: 'Are you sure you want to remove this record?',
            onConfirm: () => {
              OCS.Storage.remove(config.entity, id);
              OCS.Components.showToast('Record deleted.', 'success');
              render();
            },
          });
        })
      );
      if (config.afterRender) config.afterRender(mount, render);
    }

    render();
  }

  function initFacultyAdmin() {
    const { escapeHTML } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-faculty-view',
      entity: 'faculty',
      heading: 'Faculty Directory',
      headers: ['Name', 'Designation', 'Department', 'Subject', 'Experience'],
      renderRow: (f) => `
        <tr>
          <td><strong>${escapeHTML(f.name)}</strong></td>
          <td>${escapeHTML(f.designation)}</td>
          <td>${escapeHTML(f.department)}</td>
          <td>${escapeHTML(f.subject)}</td>
          <td>${escapeHTML(f.experience)}</td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(f.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(f.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Faculty Profile' : 'Add Faculty Member',
          bodyHtml: `
            <form id="fac-form" class="form-grid">
              <div class="form-group"><label class="form-label">Full Name</label><input name="name" class="form-control" value="${escapeHTML(item ? item.name : '')}" required /></div>
              <div class="form-group"><label class="form-label">Designation</label><input name="designation" class="form-control" value="${escapeHTML(item ? item.designation : '')}" required /></div>
              <div class="form-group"><label class="form-label">Department</label><input name="department" class="form-control" value="${escapeHTML(item ? item.department : 'Science')}" required /></div>
              <div class="form-group"><label class="form-label">Subject</label><input name="subject" class="form-control" value="${escapeHTML(item ? item.subject : '')}" required /></div>
              <div class="form-group"><label class="form-label">Qualification</label><input name="qualification" class="form-control" value="${escapeHTML(item ? item.qualification : '')}" required /></div>
              <div class="form-group"><label class="form-label">Experience</label><input name="experience" class="form-control" value="${escapeHTML(item ? item.experience : '')}" required /></div>
              <div class="form-group full-width"><label class="form-label">Short Bio</label><textarea name="bio" class="form-control">${escapeHTML(item ? item.bio : '')}</textarea></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-fac-btn">Save</button>`,
        });
        document.getElementById('save-fac-btn').addEventListener('click', () => {
          const form = document.getElementById('fac-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            name: String(fd.get('name')).trim(),
            designation: String(fd.get('designation')).trim(),
            department: String(fd.get('department')).trim(),
            subject: String(fd.get('subject')).trim(),
            qualification: String(fd.get('qualification')).trim(),
            experience: String(fd.get('experience')).trim(),
            bio: String(fd.get('bio')).trim(),
            photo: item ? item.photo : '',
          };
          if (isEdit) OCS.Storage.update('faculty', item.id, data);
          else OCS.Storage.add('faculty', { id: OCS.Utils.generateId('FAC'), ...data });
          m.close();
          OCS.Components.showToast('Faculty saved.', 'success');
          reload();
        });
      },
    });
  }

  function initNoticesAdmin() {
    const { escapeHTML, formatDate } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-notices-view',
      entity: 'notices',
      heading: 'School Notices',
      headers: ['Date', 'Title', 'Category', 'Status'],
      renderRow: (n) => `
        <tr>
          <td class="tabular-nums">${formatDate(n.date)}</td>
          <td><strong>${escapeHTML(n.title)}</strong>${n.important ? ' <small style="color:var(--color-danger);">(Important)</small>' : ''}</td>
          <td>${escapeHTML(n.category)}</td>
          <td><span class="status-label ${n.published !== false ? 'status-success' : 'status-warning'}">${n.published !== false ? 'Published' : 'Draft'}</span></td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(n.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(n.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const cats = ['General Notices', 'Examination Notices', 'Holiday Notices', 'Admission Notices', 'Events', 'Parent Announcements'];
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Notice' : 'Create Notice',
          bodyHtml: `
            <form id="notice-form" class="form-grid">
              <div class="form-group full-width"><label class="form-label">Notice Title</label><input name="title" class="form-control" value="${escapeHTML(item ? item.title : '')}" required /></div>
              <div class="form-group"><label class="form-label">Category</label>
                <select name="category" class="form-control">${cats.map((c) => `<option value="${c}" ${item && item.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
              </div>
              <div class="form-group"><label class="form-label">Publication Date</label><input name="date" type="date" class="form-control" value="${escapeHTML(item ? item.date : new Date().toISOString().slice(0, 10))}" required /></div>
              <div class="form-group full-width"><label class="form-label">Summary</label><input name="summary" class="form-control" value="${escapeHTML(item ? item.summary : '')}" required /></div>
              <div class="form-group full-width"><label class="form-label">Full Notice Content</label><textarea name="content" class="form-control" required>${escapeHTML(item ? item.content : '')}</textarea></div>
              <div class="form-group"><label><input type="checkbox" name="important" ${item && item.important ? 'checked' : ''} /> Mark as Important</label></div>
              <div class="form-group"><label><input type="checkbox" name="published" ${!item || item.published !== false ? 'checked' : ''} /> Published on Website</label></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-notice-btn">Save Notice</button>`,
        });
        document.getElementById('save-notice-btn').addEventListener('click', () => {
          const form = document.getElementById('notice-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            title: String(fd.get('title')).trim(),
            category: String(fd.get('category')),
            date: String(fd.get('date')),
            summary: String(fd.get('summary')).trim(),
            content: String(fd.get('content')).trim(),
            important: Boolean(fd.get('important')),
            published: Boolean(fd.get('published')),
            attachmentName: item ? item.attachmentName : 'OCS_Notice_Circular.txt',
          };
          if (isEdit) OCS.Storage.update('notices', item.id, data);
          else OCS.Storage.add('notices', { id: OCS.Utils.generateId('NOT'), ...data });
          m.close();
          OCS.Components.showToast('Notice saved.', 'success');
          reload();
        });
      },
    });
  }

  function initResultsAdmin() {
    const { escapeHTML } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-results-view',
      entity: 'results',
      heading: 'Examination Results (Sample Records)',
      headers: ['Year', 'Student', 'Class', 'Percentage', 'Status'],
      renderRow: (r) => `
        <tr>
          <td class="tabular-nums">${escapeHTML(r.year)}</td>
          <td><strong>${escapeHTML(r.studentName)}</strong> (Roll ${escapeHTML(r.rollNo)})</td>
          <td>${escapeHTML(r.class)}</td>
          <td class="tabular-nums">${escapeHTML(r.percentage)}% (${escapeHTML(r.grade)})</td>
          <td><span class="status-label ${r.published !== false ? 'status-success' : 'status-warning'}">${r.published !== false ? 'Published' : 'Hidden'}</span></td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(r.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(r.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Result Record' : 'Add Result Record',
          bodyHtml: `
            <form id="res-form" class="form-grid">
              <div class="form-group"><label class="form-label">Student Name</label><input name="studentName" class="form-control" value="${escapeHTML(item ? item.studentName : '')}" required /></div>
              <div class="form-group"><label class="form-label">Roll Number</label><input name="rollNo" class="form-control" value="${escapeHTML(item ? item.rollNo : '')}" required /></div>
              <div class="form-group"><label class="form-label">Class</label><input name="class" class="form-control" value="${escapeHTML(item ? item.class : 'Class X')}" required /></div>
              <div class="form-group"><label class="form-label">Academic Year</label><input name="year" class="form-control" value="${escapeHTML(item ? item.year : '2025-26')}" required /></div>
              <div class="form-group"><label class="form-label">Overall Percentage</label><input name="percentage" type="number" step="0.1" class="form-control" value="${escapeHTML(item ? item.percentage : '92.0')}" required /></div>
              <div class="form-group"><label class="form-label">Grade</label><input name="grade" class="form-control" value="${escapeHTML(item ? item.grade : 'A1')}" required /></div>
              <div class="form-group full-width"><label><input type="checkbox" name="published" ${!item || item.published !== false ? 'checked' : ''} /> Publish on Public Results Page</label></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-res-btn">Save Result</button>`,
        });
        document.getElementById('save-res-btn').addEventListener('click', () => {
          const form = document.getElementById('res-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            studentName: String(fd.get('studentName')).trim(),
            rollNo: String(fd.get('rollNo')).trim(),
            class: String(fd.get('class')).trim(),
            year: String(fd.get('year')).trim(),
            examName: item ? item.examName : 'CBSE Annual Examination (Sample Data)',
            percentage: Number(fd.get('percentage')) || 0,
            grade: String(fd.get('grade')).trim(),
            published: Boolean(fd.get('published')),
            subjects: item ? item.subjects : [{ name: 'Aggregate Core Subjects', max: 100, obtained: Number(fd.get('percentage')) || 90, grade: String(fd.get('grade')).trim() }],
          };
          if (isEdit) OCS.Storage.update('results', item.id, data);
          else OCS.Storage.add('results', { id: OCS.Utils.generateId('RES'), ...data });
          m.close();
          OCS.Components.showToast('Result record saved.', 'success');
          reload();
        });
      },
    });
  }

  function initGalleryAdmin() {
    const { escapeHTML } = OCS.Utils;
    const cfg = OCS.getConfig();
    initSimpleCrudAdmin({
      mountId: 'admin-gallery-view',
      entity: 'gallery',
      heading: 'Photo Gallery Items',
      headers: ['Title', 'Category', 'Status'],
      renderRow: (g) => `
        <tr>
          <td><strong>${escapeHTML(g.title)}</strong></td>
          <td>${escapeHTML(g.category)}</td>
          <td><span class="status-label ${g.published !== false ? 'status-success' : 'status-warning'}">${g.published !== false ? 'Published' : 'Hidden'}</span></td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(g.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(g.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const cats = ['Annual functions', 'Sports activities', 'Cultural events', 'Classroom activities', 'School infrastructure', 'Educational trips'];
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Gallery Photo' : 'Add Gallery Photo',
          bodyHtml: `
            <form id="gal-form" class="form-grid">
              <div class="form-group full-width"><label class="form-label">Photo Title</label><input name="title" class="form-control" value="${escapeHTML(item ? item.title : '')}" required /></div>
              <div class="form-group"><label class="form-label">Category</label>
                <select name="category" class="form-control">${cats.map((c) => `<option value="${c}" ${item && item.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
              </div>
              <div class="form-group"><label class="form-label">Campus Image Preset</label>
                <select name="image" class="form-control">
                  <option value="${escapeHTML(cfg.images.campus)}">Campus Building</option>
                  <option value="${escapeHTML(cfg.images.smartClassroom)}">Smart Classroom</option>
                  <option value="${escapeHTML(cfg.images.scienceLab)}">Science Lab</option>
                  <option value="${escapeHTML(cfg.images.library)}">Library</option>
                  <option value="${escapeHTML(cfg.images.sports)}">Sports Ground</option>
                </select>
              </div>
              <div class="form-group full-width"><label class="form-label">Caption</label><input name="caption" class="form-control" value="${escapeHTML(item ? item.caption : '')}" /></div>
              <div class="form-group full-width"><label><input type="checkbox" name="published" ${!item || item.published !== false ? 'checked' : ''} /> Published</label></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-gal-btn">Save</button>`,
        });
        document.getElementById('save-gal-btn').addEventListener('click', () => {
          const form = document.getElementById('gal-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            title: String(fd.get('title')).trim(),
            category: String(fd.get('category')),
            image: String(fd.get('image')),
            caption: String(fd.get('caption')).trim(),
            published: Boolean(fd.get('published')),
          };
          if (isEdit) OCS.Storage.update('gallery', item.id, data);
          else OCS.Storage.add('gallery', { id: OCS.Utils.generateId('GAL'), ...data });
          m.close();
          OCS.Components.showToast('Gallery updated.', 'success');
          reload();
        });
      },
    });
  }

  function initEventsAdmin() {
    const { escapeHTML, formatDate } = OCS.Utils;
    const cfg = OCS.getConfig();
    initSimpleCrudAdmin({
      mountId: 'admin-events-view',
      entity: 'events',
      heading: 'School Events & Activities',
      headers: ['Date', 'Event Title', 'Category', 'Venue'],
      renderRow: (ev) => `
        <tr>
          <td class="tabular-nums">${formatDate(ev.date)}</td>
          <td><strong>${escapeHTML(ev.title)}</strong></td>
          <td>${escapeHTML(ev.category)}</td>
          <td>${escapeHTML(ev.venue)}</td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(ev.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(ev.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Event' : 'Create Event',
          bodyHtml: `
            <form id="evt-form" class="form-grid">
              <div class="form-group full-width"><label class="form-label">Event Title</label><input name="title" class="form-control" value="${escapeHTML(item ? item.title : '')}" required /></div>
              <div class="form-group"><label class="form-label">Date</label><input name="date" type="date" class="form-control" value="${escapeHTML(item ? item.date : '2027-01-20')}" required /></div>
              <div class="form-group"><label class="form-label">Category</label><input name="category" class="form-control" value="${escapeHTML(item ? item.category : 'Academic')}" required /></div>
              <div class="form-group full-width"><label class="form-label">Venue</label><input name="venue" class="form-control" value="${escapeHTML(item ? item.venue : '')}" required /></div>
              <div class="form-group full-width"><label class="form-label">Description</label><textarea name="description" class="form-control" required>${escapeHTML(item ? item.description : '')}</textarea></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-evt-btn">Save Event</button>`,
        });
        document.getElementById('save-evt-btn').addEventListener('click', () => {
          const form = document.getElementById('evt-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            title: String(fd.get('title')).trim(),
            date: String(fd.get('date')),
            category: String(fd.get('category')).trim(),
            venue: String(fd.get('venue')).trim(),
            description: String(fd.get('description')).trim(),
            image: item ? item.image : cfg.images.sports,
          };
          if (isEdit) OCS.Storage.update('events', item.id, data);
          else OCS.Storage.add('events', { id: OCS.Utils.generateId('EVT'), ...data });
          m.close();
          OCS.Components.showToast('Event saved.', 'success');
          reload();
        });
      },
    });
  }

  function initVacanciesAdmin() {
    const { escapeHTML, formatDate } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-vacancies-view',
      entity: 'vacancies',
      heading: 'Career Vacancies',
      headers: ['Title', 'Department', 'Deadline', 'Status'],
      renderRow: (v) => `
        <tr>
          <td><strong>${escapeHTML(v.title)}</strong></td>
          <td>${escapeHTML(v.department)}</td>
          <td class="tabular-nums">${formatDate(v.deadline)}</td>
          <td><span class="status-label ${v.published !== false ? 'status-success' : 'status-warning'}">${v.published !== false ? 'Published' : 'Closed'}</span></td>
          <td class="text-right">
            <div class="action-btn-group">
              <button type="button" class="btn btn-outline btn-xs js-crud-edit" data-id="${escapeHTML(v.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(v.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const isEdit = Boolean(item);
        const m = OCS.Components.showModal({
          title: isEdit ? 'Edit Vacancy' : 'Create Job Vacancy',
          bodyHtml: `
            <form id="vac-form" class="form-grid">
              <div class="form-group full-width"><label class="form-label">Job Title</label><input name="title" class="form-control" value="${escapeHTML(item ? item.title : '')}" required /></div>
              <div class="form-group"><label class="form-label">Department</label><input name="department" class="form-control" value="${escapeHTML(item ? item.department : '')}" required /></div>
              <div class="form-group"><label class="form-label">Deadline</label><input name="deadline" type="date" class="form-control" value="${escapeHTML(item ? item.deadline : '2027-02-01')}" required /></div>
              <div class="form-group"><label class="form-label">Qualification</label><input name="qualification" class="form-control" value="${escapeHTML(item ? item.qualification : '')}" required /></div>
              <div class="form-group"><label class="form-label">Experience</label><input name="experience" class="form-control" value="${escapeHTML(item ? item.experience : '')}" required /></div>
              <div class="form-group full-width"><label class="form-label">Job Description</label><textarea name="description" class="form-control" required>${escapeHTML(item ? item.description : '')}</textarea></div>
              <div class="form-group full-width"><label><input type="checkbox" name="published" ${!item || item.published !== false ? 'checked' : ''} /> Published on Careers Page</label></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-vac-btn">Save Vacancy</button>`,
        });
        document.getElementById('save-vac-btn').addEventListener('click', () => {
          const form = document.getElementById('vac-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          const data = {
            title: String(fd.get('title')).trim(),
            department: String(fd.get('department')).trim(),
            deadline: String(fd.get('deadline')),
            qualification: String(fd.get('qualification')).trim(),
            experience: String(fd.get('experience')).trim(),
            employmentType: 'Full-Time',
            description: String(fd.get('description')).trim(),
            published: Boolean(fd.get('published')),
          };
          if (isEdit) OCS.Storage.update('vacancies', item.id, data);
          else OCS.Storage.add('vacancies', { id: OCS.Utils.generateId('VAC'), ...data });
          m.close();
          OCS.Components.showToast('Vacancy saved.', 'success');
          reload();
        });
      },
    });
  }

  function initJobsAdmin() {
    const { escapeHTML, formatDate } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-jobs-view',
      entity: 'jobApplications',
      heading: 'Job Applications',
      canAdd: false,
      headers: ['Submitted', 'Applicant', 'Position', 'Resume (Demo)', 'Status'],
      renderRow: (j) => `
        <tr>
          <td class="tabular-nums">${formatDate(j.submittedAt)}</td>
          <td><strong>${escapeHTML(j.applicantName)}</strong><br/><small>${escapeHTML(j.email)} · ${escapeHTML(j.phone)}</small></td>
          <td>${escapeHTML(j.position)}</td>
          <td><button type="button" class="btn btn-outline btn-xs js-demo-resume" data-name="${escapeHTML(j.resumeName)}">${escapeHTML(j.resumeName)}</button></td>
          <td>
            <select class="form-control js-job-status" data-id="${escapeHTML(j.id)}" style="padding:0.3rem 0.5rem;font-size:0.8rem;">
              ${['Received', 'Shortlisted', 'Rejected'].map((s) => `<option value="${s}" ${j.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td class="text-right">
            <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(j.id)}">Delete</button>
          </td>
        </tr>
      `,
      afterRender: (mount) => {
        mount.querySelectorAll('.js-job-status').forEach((sel) =>
          sel.addEventListener('change', () => {
            OCS.Storage.update('jobApplications', sel.getAttribute('data-id'), { status: sel.value });
            OCS.Components.showToast('Applicant status updated.', 'success');
          })
        );
        mount.querySelectorAll('.js-demo-resume').forEach((btn) =>
          btn.addEventListener('click', () => {
            OCS.Components.showToast(`Demo placeholder (${btn.getAttribute('data-name')}) — binary resume downloads require backend storage.`, 'info');
          })
        );
      },
    });
  }

  function initFeesAdmin() {
    const { escapeHTML, formatCurrency, formatDate } = OCS.Utils;
    initSimpleCrudAdmin({
      mountId: 'admin-fees-view',
      entity: 'fees',
      heading: 'Student Fee Records (Demo)',
      headers: ['Student ID', 'Term', 'Total', 'Paid', 'Due Date', 'Status'],
      renderRow: (f) => `
        <tr>
          <td class="tabular-nums">${escapeHTML(f.studentId)}</td>
          <td><strong>${escapeHTML(f.term)}</strong></td>
          <td class="text-right tabular-nums">${formatCurrency(f.totalAmount)}</td>
          <td class="text-right tabular-nums">${formatCurrency(f.paidAmount)}</td>
          <td class="tabular-nums">${formatDate(f.dueDate)}</td>
          <td><span class="status-label ${f.status === 'Paid' ? 'status-success' : 'status-warning'}">${escapeHTML(f.status)}</span></td>
          <td class="text-right">
            <div class="action-btn-group">
              ${f.status !== 'Paid' ? `<button type="button" class="btn btn-primary btn-xs js-mark-paid" data-id="${escapeHTML(f.id)}">Mark Paid</button>` : ''}
              <button type="button" class="btn btn-danger btn-xs js-crud-del" data-id="${escapeHTML(f.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `,
      openForm: (item, reload) => {
        const m = OCS.Components.showModal({
          title: 'Add Fee Installment',
          bodyHtml: `
            <form id="fee-add-form" class="form-grid">
              <div class="form-group"><label class="form-label">Student ID</label><input name="studentId" class="form-control" value="OCS-STU-2026-001" required /></div>
              <div class="form-group"><label class="form-label">Term</label><input name="term" class="form-control" placeholder="Quarter 4 (Jan - Mar 2027)" required /></div>
              <div class="form-group"><label class="form-label">Total Amount (INR)</label><input name="totalAmount" type="number" class="form-control" value="18500" required /></div>
              <div class="form-group"><label class="form-label">Due Date</label><input name="dueDate" type="date" class="form-control" value="2027-01-15" required /></div>
            </form>
          `,
          footerHtml: `<button type="button" class="btn btn-primary btn-sm" id="save-fee-btn">Create Fee Record</button>`,
        });
        document.getElementById('save-fee-btn').addEventListener('click', () => {
          const form = document.getElementById('fee-add-form');
          if (!OCS.Validation.validateContainer(form)) return;
          const fd = new FormData(form);
          OCS.Storage.add('fees', {
            id: OCS.Utils.generateId('FEE'),
            studentId: String(fd.get('studentId')).trim(),
            term: String(fd.get('term')).trim(),
            totalAmount: Number(fd.get('totalAmount')) || 0,
            paidAmount: 0,
            dueDate: String(fd.get('dueDate')),
            paidDate: '',
            receiptNo: '',
            paymentMethod: '',
            status: 'Pending',
          });
          m.close();
          OCS.Components.showToast('Fee installment created.', 'success');
          reload();
        });
      },
      afterRender: (mount, reload) => {
        mount.querySelectorAll('.js-mark-paid').forEach((btn) =>
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const fee = OCS.Storage.getById('fees', id);
            if (!fee) return;
            OCS.Storage.update('fees', id, {
              paidAmount: fee.totalAmount,
              paidDate: new Date().toISOString().slice(0, 10),
              receiptNo: OCS.Utils.generateId('OCS-RCP'),
              paymentMethod: 'School Office Receipt (Demo)',
              status: 'Paid',
            });
            OCS.Components.showToast('Fee marked as paid.', 'success');
            reload();
          })
        );
      },
    });
  }

  /* ------------------------------------------------------------------------
     5. Website Settings
     ------------------------------------------------------------------------ */
  function initSettingsAdmin() {
    const mount = document.getElementById('admin-settings-view');
    if (!mount) return;
    const cfg = OCS.getConfig();
    const { escapeHTML } = OCS.Utils;

    mount.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:1rem;">Centralized Website Settings</h3>
        <p style="font-size:0.875rem;color:var(--color-text-muted);margin-bottom:1.5rem;">
          Updates saved here persist in <code>localStorage</code> and immediately reflect across the public website header, footer, homepage, and contact pages.
        </p>
        <form id="site-settings-form" class="form-grid">
          <div class="form-group"><label class="form-label">School Name</label><input name="schoolName" class="form-control" value="${escapeHTML(cfg.schoolName)}" required /></div>
          <div class="form-group"><label class="form-label">CBSE Affiliation Number</label><input name="affiliationNumber" class="form-control" value="${escapeHTML(cfg.affiliationNumber)}" required /></div>
          <div class="form-group"><label class="form-label">Contact Phone</label><input name="phone" class="form-control" value="${escapeHTML(cfg.phone)}" required /></div>
          <div class="form-group"><label class="form-label">Contact Email</label><input name="email" class="form-control" value="${escapeHTML(cfg.email)}" required /></div>
          <div class="form-group full-width"><label class="form-label">School Address</label><input name="address" class="form-control" value="${escapeHTML(cfg.address)}" required /></div>
          <div class="form-group"><label class="form-label">Logo Path</label><input name="logoPath" class="form-control" value="${escapeHTML(cfg.logoPath)}" required /></div>
          <div class="form-group"><label class="form-label">WhatsApp Number (digits only, optional)</label><input name="whatsappNumber" class="form-control" value="${escapeHTML(cfg.whatsappNumber || '')}" placeholder="e.g. 919810000000" /></div>
          <div class="form-group full-width"><label class="form-label">Homepage Announcement Strip</label><input name="homepageAnnouncement" class="form-control" value="${escapeHTML(cfg.homepageAnnouncement)}" required /></div>
          <div class="form-group full-width"><label class="form-label">Principal's Message</label><textarea name="principalMessage" class="form-control" required>${escapeHTML(cfg.principal.message)}</textarea></div>
          <div class="form-group"><label class="form-label">Facebook URL</label><input name="facebook" class="form-control" value="${escapeHTML(cfg.social.facebook)}" /></div>
          <div class="form-group"><label class="form-label">Instagram URL</label><input name="instagram" class="form-control" value="${escapeHTML(cfg.social.instagram)}" /></div>
          <div class="form-group full-width" style="display:flex;gap:0.75rem;flex-direction:row;margin-top:0.5rem;">
            <button type="submit" class="btn btn-primary">Save Website Settings</button>
            <button type="button" id="restore-settings-btn" class="btn btn-outline">Restore Defaults</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('site-settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const updated = {
        schoolName: String(fd.get('schoolName')).trim(),
        affiliationNumber: String(fd.get('affiliationNumber')).trim(),
        phone: String(fd.get('phone')).trim(),
        email: String(fd.get('email')).trim(),
        address: String(fd.get('address')).trim(),
        logoPath: String(fd.get('logoPath')).trim(),
        whatsappNumber: String(fd.get('whatsappNumber')).trim(),
        homepageAnnouncement: String(fd.get('homepageAnnouncement')).trim(),
        principal: {
          ...cfg.principal,
          message: String(fd.get('principalMessage')).trim(),
        },
        social: {
          ...cfg.social,
          facebook: String(fd.get('facebook')).trim(),
          instagram: String(fd.get('instagram')).trim(),
        },
      };
      global.localStorage.setItem(OCS.Storage.KEYS.siteSettings, JSON.stringify(updated));
      OCS.Components.showToast('Website settings saved.', 'success');
    });

    document.getElementById('restore-settings-btn').addEventListener('click', () => {
      global.localStorage.removeItem(OCS.Storage.KEYS.siteSettings);
      OCS.Components.showToast('Default settings restored.', 'info');
      initSettingsAdmin();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAdminLogin();
    const pageKey = document.body.getAttribute('data-admin-page');
    const titleMap = {
      dashboard: 'Admin Dashboard Overview',
      students: 'Student Management',
      admissions: 'Admission Management',
      enquiries: 'Admission Enquiries',
      faculty: 'Faculty Management',
      notices: 'Notice Management',
      results: 'Results Management',
      gallery: 'Gallery Management',
      events: 'Events Management',
      vacancies: 'Vacancy Management',
      'job-applications': 'Job Applications',
      fees: 'Fee Management',
      settings: 'Website Settings',
    };
    if (pageKey && renderAdminShell(titleMap[pageKey] || 'Admin Dashboard', pageKey)) {
      if (pageKey === 'dashboard') initDashboardOverview();
      if (pageKey === 'students') initStudentsAdmin();
      if (pageKey === 'admissions') initAdmissionsAdmin();
      if (pageKey === 'enquiries') initEnquiriesAdmin();
      if (pageKey === 'faculty') initFacultyAdmin();
      if (pageKey === 'notices') initNoticesAdmin();
      if (pageKey === 'results') initResultsAdmin();
      if (pageKey === 'gallery') initGalleryAdmin();
      if (pageKey === 'events') initEventsAdmin();
      if (pageKey === 'vacancies') initVacanciesAdmin();
      if (pageKey === 'job-applications') initJobsAdmin();
      if (pageKey === 'fees') initFeesAdmin();
      if (pageKey === 'settings') initSettingsAdmin();
    }
  });
})(window);
