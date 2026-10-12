const assert = require('node:assert/strict');
const test = require('node:test');
const projects = require('../src/main/resources/static/assets/js/data/projects.js');
const renderProjectCard = require('../src/main/resources/static/assets/js/components/project-card.js');

test('project data renders one card per project with its highlights', () => {
  const cards = projects.map(renderProjectCard);

  assert.equal(projects.length, 3);
  assert.equal(cards.length, 3);
  assert.ok(cards.every((card) => card.includes('<article class="project-card">')));
  assert.deepEqual(projects.map(({ title }) => title), [
    'Hospital Management System',
    'AI Healthcare Chatbot',
    'AI Research Assistant'
  ]);
});

test('project cards escape content before rendering HTML', () => {
  const card = renderProjectCard({
    category: '<img src=x>',
    collaboration: 'Solo',
    title: 'A & B',
    description: 'A "quoted" description',
    highlights: ['<script>alert(1)</script>']
  });

  assert.ok(card.includes('&lt;img src=x&gt;'));
  assert.ok(card.includes('A &amp; B'));
  assert.ok(card.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!card.includes('<script>'));
});
