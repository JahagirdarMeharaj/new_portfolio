(function (root, factory) {
  const renderProjectCard = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = renderProjectCard;
  }

  if (root) {
    root.renderProjectCard = renderProjectCard;
  }
})(typeof window === 'undefined' ? null : window, function () {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));

  return function renderProjectCard(project) {
    if (!project || !Array.isArray(project.highlights)) {
      throw new TypeError('A project with a highlights array is required.');
    }

    return `
      <article class="project-card">
        <div class="meta">
          <span>${escapeHtml(project.category)}</span>
          <span>${escapeHtml(project.collaboration)}</span>
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <ul>
          ${project.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}
        </ul>
      </article>
    `;
  };
});
