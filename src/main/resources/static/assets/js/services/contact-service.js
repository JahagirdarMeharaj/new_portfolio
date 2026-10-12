(function (root, factory) {
  const service = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = service;
  }

  if (root) {
    root.ContactService = service;
  }
})(typeof window === 'undefined' ? null : window, function () {
  const recipient = 'jmmeharaj313@gmail.com';

  function createMailtoUrl(values) {
    const name = String(values.name).trim();
    const email = String(values.email).trim();
    const message = String(values.message).trim();
    const mobile = String(values.mobile || '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${mobile || 'Not provided'}\n\nMessage:\n${message}`
    );

    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  return { createMailtoUrl };
});
