const assert = require('node:assert/strict');
const test = require('node:test');
const { getLinks } = require('../src/main/resources/static/assets/js/navigation.js');

test('navigation from the home page links to each page and marks home active', () => {
  const links = getLinks('/index.html');

  assert.deepEqual(links.map(({ href }) => href), [
    'index.html',
    'pages/projects.html',
    'pages/about.html',
    'pages/contact.html'
  ]);
  assert.deepEqual(links.filter(({ active }) => active).map(({ key }) => key), ['home']);
});

test('navigation from a nested page uses sibling links and selects the current page', () => {
  const links = getLinks('/pages/about.html');

  assert.deepEqual(links.map(({ href }) => href), [
    '../index.html',
    '../pages/projects.html',
    '../pages/about.html',
    '../pages/contact.html'
  ]);
  assert.deepEqual(links.filter(({ active }) => active).map(({ key }) => key), ['about']);
});
