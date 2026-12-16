/**
 * Origin Central School — Form Validation Utilities
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  function isRequired(val) {
    return String(val || '').trim().length > 0;
  }

  function isEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val || '').trim());
  }

  function isPhone(val) {
    const digits = String(val || '').replace(/[\s\-+()]/g, '');
    return /^[0-9]{10,13}$/.test(digits);
  }

  function isPinCode(val) {
    return /^[0-9]{6}$/.test(String(val || '').trim());
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    inputEl.classList.add('is-invalid');
    const group = inputEl.closest('.form-group');
    if (group) {
      let err = group.querySelector('.form-error');
      if (!err) {
        err = document.createElement('span');
        err.className = 'form-error';
        group.appendChild(err);
      }
      err.textContent = message;
    }
  }

  function clearFieldError(inputEl) {
    if (!inputEl) return;
    inputEl.classList.remove('is-invalid');
    const group = inputEl.closest('.form-group');
    if (group) {
      const err = group.querySelector('.form-error');
      if (err) err.textContent = '';
    }
  }

  function validateContainer(containerEl) {
    if (!containerEl) return true;
    const fields = containerEl.querySelectorAll('input, select, textarea');
    let valid = true;

    fields.forEach((field) => {
      clearFieldError(field);
      if (field.disabled || field.type === 'hidden') return;
      const val = field.value.trim();

      if (field.hasAttribute('required') && !isRequired(val)) {
        setFieldError(field, 'This field is required.');
        valid = false;
        return;
      }

      if (!val) return;

      if (field.type === 'email' && !isEmail(val)) {
        setFieldError(field, 'Please enter a valid email address.');
        valid = false;
      } else if (field.dataset.validate === 'phone' && !isPhone(val)) {
        setFieldError(field, 'Please enter a valid 10-digit mobile number.');
        valid = false;
      } else if (field.dataset.validate === 'pin' && !isPinCode(val)) {
        setFieldError(field, 'Please enter a valid 6-digit PIN code.');
        valid = false;
      }
    });

    return valid;
  }

  OCS.Validation = {
    isRequired,
    isEmail,
    isPhone,
    isPinCode,
    setFieldError,
    clearFieldError,
    validateContainer,
  };
})(window);
