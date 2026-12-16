/**
 * Origin Central School — 6-Step Online Admission Form & Application Status Tracker
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function initOnlineAdmission() {
    const form = document.getElementById('online-admission-form');
    if (!form) return;

    const panels = Array.from(form.querySelectorAll('.step-panel'));
    const stepItems = Array.from(document.querySelectorAll('.stepper .step-item'));
    const prevBtn = document.getElementById('adm-prev-btn');
    const nextBtn = document.getElementById('adm-next-btn');
    const submitBtn = document.getElementById('adm-submit-btn');
    const reviewMount = document.getElementById('adm-review-summary');
    const confirmationBox = document.getElementById('adm-confirmation');
    const wrapperBox = document.getElementById('adm-form-wrapper');

    let currentStep = 0;

    function collectData() {
      const fd = new FormData(form);
      const fileName = (id) => {
        const el = document.getElementById(id);
        return el && el.files && el.files[0] ? el.files[0].name : 'Not attached (Demo)';
      };

      return {
        studentName: String(fd.get('studentName') || '').trim(),
        dob: String(fd.get('dob') || '').trim(),
        gender: String(fd.get('gender') || '').trim(),
        applyingClass: String(fd.get('applyingClass') || '').trim(),
        nationality: String(fd.get('nationality') || '').trim(),
        fatherName: String(fd.get('fatherName') || '').trim(),
        motherName: String(fd.get('motherName') || '').trim(),
        guardianName: String(fd.get('guardianName') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        state: String(fd.get('state') || '').trim(),
        pinCode: String(fd.get('pinCode') || '').trim(),
        previousSchool: String(fd.get('previousSchool') || '').trim(),
        previousClass: String(fd.get('previousClass') || '').trim(),
        previousBoard: String(fd.get('previousBoard') || '').trim(),
        previousYear: String(fd.get('previousYear') || '').trim(),
        documents: {
          photo: fileName('doc-photo'),
          birthCertificate: fileName('doc-birth'),
          marksheet: fileName('doc-marksheet'),
          transferCertificate: fileName('doc-tc'),
          other: fileName('doc-other'),
        },
      };
    }

    function renderReview() {
      if (!reviewMount) return;
      const d = collectData();
      const { escapeHTML } = OCS.Utils;

      const block = (title, stepIdx, rows) => `
        <div class="review-section">
          <div class="review-section-head">
            <strong>${escapeHTML(title)}</strong>
            <button type="button" class="btn btn-outline btn-xs js-jump-step" data-step="${stepIdx}">Edit</button>
          </div>
          <div class="review-grid">
            ${rows
              .map(
                ([k, v]) => `
              <div class="review-row">
                <span>${escapeHTML(k)}</span>
                <strong>${escapeHTML(v || '—')}</strong>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      reviewMount.innerHTML =
        block('1. Student Information', 0, [
          ['Student Full Name', d.studentName],
          ['Date of Birth', d.dob],
          ['Gender', d.gender],
          ['Applying Class', d.applyingClass],
          ['Nationality', d.nationality],
        ]) +
        block('2. Parent / Guardian Information', 1, [
          ["Father's Name", d.fatherName],
          ["Mother's Name", d.motherName],
          ['Guardian Name', d.guardianName],
          ['Mobile Number', d.phone],
          ['Email Address', d.email],
        ]) +
        block('3. Address Information', 2, [
          ['Address', d.address],
          ['City', d.city],
          ['State', d.state],
          ['PIN Code', d.pinCode],
        ]) +
        block('4. Previous School Information', 3, [
          ['Previous School', d.previousSchool],
          ['Previous Class', d.previousClass],
          ['Previous Board', d.previousBoard],
          ['Academic Year', d.previousYear],
        ]) +
        block('5. Document Metadata (Demo Upload)', 4, [
          ['Student Photograph', d.documents.photo],
          ['Birth Certificate', d.documents.birthCertificate],
          ['Previous Marksheet', d.documents.marksheet],
          ['Transfer Certificate', d.documents.transferCertificate],
          ['Other Documents', d.documents.other],
        ]);

      reviewMount.querySelectorAll('.js-jump-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          showStep(Number(btn.getAttribute('data-step')));
        });
      });
    }

    function showStep(idx) {
      currentStep = Math.max(0, Math.min(idx, panels.length - 1));
      panels.forEach((p, i) => p.classList.toggle('active', i === currentStep));
      stepItems.forEach((s, i) => {
        s.classList.toggle('active', i === currentStep);
        s.classList.toggle('completed', i < currentStep);
      });

      if (prevBtn) prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
      if (nextBtn) nextBtn.style.display = currentStep === panels.length - 1 ? 'none' : 'inline-flex';
      if (submitBtn) submitBtn.style.display = currentStep === panels.length - 1 ? 'inline-flex' : 'none';

      if (currentStep === panels.length - 1) {
        renderReview();
      }
      global.scrollTo({ top: 180, behavior: 'smooth' });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const activePanel = panels[currentStep];
        if (!OCS.Validation.validateContainer(activePanel)) {
          OCS.Components.showToast('Please complete all required fields in this step.', 'error');
          return;
        }
        showStep(currentStep + 1);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => showStep(currentStep - 1));
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = collectData();
      const record = {
        id: OCS.Utils.generateId('OCS-ADM'),
        submittedAt: new Date().toISOString().slice(0, 10),
        status: 'Pending',
        ...data,
      };

      OCS.Storage.add('admissions', record);

      if (wrapperBox) wrapperBox.style.display = 'none';
      if (confirmationBox) {
        const { escapeHTML, resolvePath } = OCS.Utils;
        confirmationBox.style.display = 'block';
        confirmationBox.innerHTML = `
          <div class="print-header">
            <div>
              <strong>Origin Central School</strong><br/>
              <small>Online Admission Application Summary (Demo)</small>
            </div>
            <div>Date: ${escapeHTML(record.submittedAt)}</div>
          </div>
          <div class="card" style="padding:2rem;">
            <span class="status-label status-success">Application Submitted (Demo)</span>
            <h2 style="margin-top:0.75rem;">Application Reference: <span class="tabular-nums">${escapeHTML(record.id)}</span></h2>
            <p style="color:var(--color-text-muted);">
              Please save this reference number and your registered mobile number (<strong>${escapeHTML(record.phone)}</strong>) to track your admission status.
            </p>
            <div class="review-section">
              <div class="review-grid">
                <div class="review-row"><span>Applicant Name</span><strong>${escapeHTML(record.studentName)}</strong></div>
                <div class="review-row"><span>Class Applying For</span><strong>${escapeHTML(record.applyingClass)}</strong></div>
                <div class="review-row"><span>Parent / Father Name</span><strong>${escapeHTML(record.fatherName)}</strong></div>
                <div class="review-row"><span>Mobile Number</span><strong>${escapeHTML(record.phone)}</strong></div>
                <div class="review-row"><span>Email</span><strong>${escapeHTML(record.email)}</strong></div>
                <div class="review-row"><span>Current Status</span><strong>Pending</strong></div>
              </div>
            </div>
            <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.25rem;" class="no-print">
              <button type="button" class="btn btn-navy" id="print-adm-summary">Print Application Summary</button>
              <a href="${resolvePath('pages/admission-status.html')}?appId=${encodeURIComponent(record.id)}" class="btn btn-primary">Track Application Status</a>
              <button type="button" class="btn btn-outline" id="new-adm-btn">Submit Another Application</button>
            </div>
          </div>
        `;

        document.getElementById('print-adm-summary').addEventListener('click', () => global.print());
        document.getElementById('new-adm-btn').addEventListener('click', () => {
          form.reset();
          confirmationBox.style.display = 'none';
          if (wrapperBox) wrapperBox.style.display = 'block';
          showStep(0);
        });
      }

      OCS.Components.showToast(`Application ${record.id} submitted successfully.`, 'success');
    });

    showStep(0);
  }

  function initAdmissionStatus() {
    const form = document.getElementById('status-check-form');
    const resultBox = document.getElementById('status-result-box');
    if (!form || !resultBox) return;

    const appInput = document.getElementById('status-app-id');
    const phoneInput = document.getElementById('status-phone');

    const prefillId = OCS.Utils.getQueryParam('appId');
    if (prefillId && appInput) appInput.value = prefillId;

    function renderResult(record) {
      const { escapeHTML, formatDate } = OCS.Utils;
      if (!record) {
        resultBox.innerHTML = `
          <div class="empty-state">
            <h4>No Matching Application Found</h4>
            <p>Verify the Application Reference Number and Registered Mobile Number. Sample test IDs: <strong>OCS-ADM-2026-1042</strong> (9822001122) or <strong>OCS-ADM-2026-1089</strong> (9833004455).</p>
          </div>
        `;
        return;
      }

      const statusClassMap = {
        Approved: 'status-success',
        'Under Review': 'status-info',
        Pending: 'status-warning',
        Rejected: 'status-danger',
      };
      const cls = statusClassMap[record.status] || 'status-info';

      resultBox.innerHTML = `
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1rem;">
            <div>
              <div style="font-size:0.8rem;color:var(--color-text-muted);">Application Reference</div>
              <h3 style="margin:0;" class="tabular-nums">${escapeHTML(record.id)}</h3>
            </div>
            <span class="status-label ${cls}">${escapeHTML(record.status)}</span>
          </div>
          <div class="review-grid">
            <div class="review-row"><span>Student Name</span><strong>${escapeHTML(record.studentName)}</strong></div>
            <div class="review-row"><span>Applying Class</span><strong>${escapeHTML(record.applyingClass)}</strong></div>
            <div class="review-row"><span>Parent / Guardian</span><strong>${escapeHTML(record.fatherName)}</strong></div>
            <div class="review-row"><span>Submitted On</span><strong>${formatDate(record.submittedAt)}</strong></div>
          </div>
        </div>
      `;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(form)) return;
      const idVal = appInput.value.trim().toLowerCase();
      const phoneVal = phoneInput.value.trim();

      const all = OCS.Storage.getAll('admissions');
      const match = all.find(
        (a) => a.id.toLowerCase() === idVal && String(a.phone).trim() === phoneVal
      );
      renderResult(match);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initOnlineAdmission();
    initAdmissionStatus();
  });
})(window);
