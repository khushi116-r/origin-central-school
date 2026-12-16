/**
 * Origin Central School — Enquiries, Contact & Careers Job Forms
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function bindEnquiryForm(formId, alertId) {
    const form = document.getElementById(formId);
    const alertEl = document.getElementById(alertId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(form)) {
        OCS.Components.showToast('Please correct the highlighted fields.', 'error');
        return;
      }

      const fd = new FormData(form);
      const record = {
        id: OCS.Utils.generateId('ENQ'),
        createdAt: new Date().toISOString().slice(0, 10),
        studentName: String(fd.get('studentName') || '').trim(),
        parentName: String(fd.get('parentName') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        applyingClass: String(fd.get('applyingClass') || '').trim(),
        message: String(fd.get('message') || '').trim(),
        status: 'New',
      };

      OCS.Storage.add('enquiries', record);
      form.reset();

      if (alertEl) {
        alertEl.className = 'form-alert success show';
        alertEl.innerHTML = `Thank you! Your admission enquiry (Reference: <strong>${OCS.Utils.escapeHTML(record.id)}</strong>) has been recorded in the demo system. Our admissions office will contact you shortly.`;
      }
      OCS.Components.showToast('Admission enquiry submitted successfully.', 'success');
    });
  }

  function bindContactForm() {
    const form = document.getElementById('contact-form');
    const alertEl = document.getElementById('contact-alert');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(form)) {
        OCS.Components.showToast('Please check your contact details.', 'error');
        return;
      }

      const fd = new FormData(form);
      const record = {
        id: OCS.Utils.generateId('MSG'),
        createdAt: new Date().toISOString().slice(0, 10),
        studentName: String(fd.get('subject') || 'General Contact').trim(),
        parentName: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        applyingClass: 'General Enquiry',
        message: String(fd.get('message') || '').trim(),
        status: 'New',
      };

      OCS.Storage.add('enquiries', record);
      form.reset();

      if (alertEl) {
        alertEl.className = 'form-alert success show';
        alertEl.innerHTML = `Your message has been submitted (Reference: <strong>${OCS.Utils.escapeHTML(record.id)}</strong>). Thank you for reaching out to Origin Central School.`;
      }
      OCS.Components.showToast('Message sent successfully.', 'success');
    });
  }

  function initCareersPage() {
    const listEl = document.getElementById('vacancies-list');
    if (!listEl) return;

    const vacancies = OCS.Storage.getAll('vacancies').filter((v) => v.published !== false);
    const { escapeHTML, formatDate, resolvePath } = OCS.Utils;

    if (!vacancies.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h4>No Active Openings Listed</h4>
          <p>Check back soon or submit a general profile to the school administration.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = vacancies
      .map(
        (v) => `
        <article class="card card-hover" style="display:flex;flex-direction:column;">
          <div class="card-meta">
            <span>${escapeHTML(v.department)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>${escapeHTML(v.employmentType)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="tabular-nums">Apply by ${formatDate(v.deadline)}</span>
          </div>
          <h3 class="card-title">${escapeHTML(v.title)}</h3>
          <p class="card-desc">${escapeHTML(v.description)}</p>
          <div style="font-size:0.85rem;margin-bottom:1.1rem;display:flex;flex-direction:column;gap:0.25rem;">
            <div><strong>Qualification:</strong> ${escapeHTML(v.qualification)}</div>
            <div><strong>Experience:</strong> ${escapeHTML(v.experience)}</div>
          </div>
          <div style="margin-top:auto;">
            <a href="${resolvePath('pages/apply-job.html')}?role=${encodeURIComponent(v.title)}" class="btn btn-primary btn-sm">Apply for Position</a>
          </div>
        </article>
      `
      )
      .join('');
  }

  function initJobApplicationForm() {
    const form = document.getElementById('job-application-form');
    const alertEl = document.getElementById('job-alert');
    if (!form) return;

    const positionSelect = document.getElementById('job-position');
    if (positionSelect) {
      const vacancies = OCS.Storage.getAll('vacancies').filter((v) => v.published !== false);
      const selectedRole = OCS.Utils.getQueryParam('role') || '';
      positionSelect.innerHTML =
        `<option value="">Select Position</option>` +
        vacancies
          .map((v) => `<option value="${OCS.Utils.escapeHTML(v.title)}">${OCS.Utils.escapeHTML(v.title)}</option>`)
          .join('') +
        `<option value="Other Teaching / Administrative Role">Other Teaching / Administrative Role</option>`;
      if (selectedRole) positionSelect.value = selectedRole;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!OCS.Validation.validateContainer(form)) {
        OCS.Components.showToast('Please complete all required application fields.', 'error');
        return;
      }

      const fd = new FormData(form);
      const resumeInput = document.getElementById('job-resume');
      const resumeFile = resumeInput && resumeInput.files && resumeInput.files[0];

      const application = {
        id: OCS.Utils.generateId('JOB'),
        submittedAt: new Date().toISOString().slice(0, 10),
        applicantName: String(fd.get('applicantName') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        position: String(fd.get('position') || '').trim(),
        qualification: String(fd.get('qualification') || '').trim(),
        experience: String(fd.get('experience') || '').trim(),
        resumeName: resumeFile ? resumeFile.name : 'Demo_Resume_Attachment.pdf',
        coverLetter: String(fd.get('coverLetter') || '').trim(),
        status: 'Received',
      };

      OCS.Storage.add('jobApplications', application);
      form.reset();

      if (alertEl) {
        alertEl.className = 'form-alert success show';
        alertEl.innerHTML = `Application submitted! Your reference ID is <strong>${OCS.Utils.escapeHTML(application.id)}</strong>. Note: File uploads run in demo mode until backend storage is connected.`;
      }
      OCS.Components.showToast('Job application submitted.', 'success');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEnquiryForm('home-enquiry-form', 'home-enquiry-alert');
    bindEnquiryForm('admission-enquiry-form', 'admission-enquiry-alert');
    bindContactForm();
    initCareersPage();
    initJobApplicationForm();
  });

  OCS.Forms = { bindEnquiryForm };
})(window);
