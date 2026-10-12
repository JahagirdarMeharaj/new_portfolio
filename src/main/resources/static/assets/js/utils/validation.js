(function (root, factory) {
  const validation = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = validation;
  }

  if (root) {
    root.ContactValidation = validation;
  }
})(typeof window === 'undefined' ? null : window, function () {
  function validateContact(values) {
    const errors = {};
    const name = String(values.name || '').trim();
    const email = String(values.email || '').trim();
    const message = String(values.message || '').trim();
    const mobile = String(values.mobile || '').trim();

    if (!name) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.';
    if (!message) errors.message = 'Please enter a message.';
    if (mobile && !/^\d{10}$/.test(mobile)) errors.mobile = 'Enter a 10-digit phone number or leave this field blank.';

    return { valid: Object.keys(errors).length === 0, errors };
  }

  return { validateContact };
});
