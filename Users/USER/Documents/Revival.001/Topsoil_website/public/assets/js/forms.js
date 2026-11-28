/**
 * TOPSOIL PAVING — Form Handling
 */

// ── Validation helpers ─────────────────────────────────────────
const Validators = {
  required: v => v.trim() !== '',
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone:    v => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()),
  minLen:   n => v => v.trim().length >= n
};

function validateField(input) {
  const rules  = (input.dataset.validate || '').split('|').filter(Boolean);
  const label  = input.closest('.form-group')?.querySelector('.form-label')?.textContent?.replace('*','').trim() || 'Field';
  const errEl  = input.closest('.form-group')?.querySelector('.form-error');
  let   valid  = true;
  let   msg    = '';

  for (const rule of rules) {
    const [name, arg] = rule.split(':');
    if (name === 'required' && !Validators.required(input.value)) {
      msg = `${label} is required.`; valid = false; break;
    }
    if (name === 'email' && input.value.trim() && !Validators.email(input.value)) {
      msg = 'Please enter a valid email address.'; valid = false; break;
    }
    if (name === 'phone' && input.value.trim() && !Validators.phone(input.value)) {
      msg = 'Please enter a valid phone number.'; valid = false; break;
    }
    if (name === 'minLen' && !Validators.minLen(parseInt(arg))(input.value)) {
      msg = `${label} must be at least ${arg} characters.`; valid = false; break;
    }
  }

  input.classList.toggle('error', !valid);
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.toggle('visible', !valid);
  }
  return valid;
}

// ── Enquiry / Contact form ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const inputs = form.querySelectorAll('[data-validate]');

  // Live validation on blur
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  // Pre-fill product from URL param
  const productParam = getQueryParam('product');
  const productField = form.querySelector('[name="product_of_interest"]');
  if (productParam && productField) {
    productField.value = decodeURIComponent(productParam);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Validate all
    let formValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) formValid = false;
    });
    if (!formValid) {
      inputs[0].closest('.form-group')?.querySelector('.form-error.visible')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    const payload = Object.fromEntries(new FormData(form));

    try {
      await submitEnquiry(payload);
      form.reset();
      showSuccess();
    } catch (err) {
      showError(err.message || 'Something went wrong. Please try again or contact us directly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  function showSuccess() {
    const el = document.getElementById('form-success');
    if (el) {
      el.style.display = 'block';
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.style.display = 'none';
    } else {
      Toast?.show('Enquiry sent! We will be in touch shortly.', 'success', 6000);
    }
  }

  function showError(msg) {
    const el = document.getElementById('form-error');
    if (el) {
      el.textContent = msg;
      el.style.display = 'block';
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      Toast?.show(msg, 'error', 6000);
    }
  }
});
