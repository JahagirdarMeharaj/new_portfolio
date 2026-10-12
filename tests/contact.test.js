const assert = require('node:assert/strict');
const test = require('node:test');
const { validateContact } = require('../src/main/resources/static/assets/js/utils/validation.js');
const { createMailtoUrl } = require('../src/main/resources/static/assets/js/services/contact-service.js');

test('contact validation accepts a valid message with an optional phone number', () => {
  assert.deepEqual(validateContact({
    name: 'Meharaj',
    email: 'meharaj@example.com',
    mobile: '9876543210',
    message: 'I would like to discuss a project.'
  }), { valid: true, errors: {} });

  assert.deepEqual(validateContact({
    name: 'Meharaj',
    email: 'meharaj@example.com',
    message: 'Hello'
  }), { valid: true, errors: {} });
});

test('contact validation reports missing and malformed values', () => {
  const result = validateContact({
    name: ' ',
    email: 'invalid',
    mobile: '123',
    message: ''
  });

  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'message', 'mobile', 'name']);
});

test('contact service builds a mailto link from validated form values', () => {
  const url = createMailtoUrl({
    name: 'Meharaj',
    email: 'meharaj@example.com',
    mobile: '',
    message: 'Let’s talk.'
  });
  const params = new URLSearchParams(url.split('?')[1]);

  assert.ok(url.startsWith('mailto:jmmeharaj313@gmail.com?'));
  assert.equal(params.get('subject'), 'Portfolio enquiry from Meharaj');
  assert.match(params.get('body'), /Email: meharaj@example\.com/);
  assert.match(params.get('body'), /Phone: Not provided/);
  assert.match(params.get('body'), /Message:\nLet’s talk\./);
});
