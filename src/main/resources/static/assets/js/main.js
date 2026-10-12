document.addEventListener('DOMContentLoaded', () => {
  const projectList = document.querySelector('[data-project-list]');
  if (projectList && Array.isArray(window.portfolioProjects)) {
    projectList.innerHTML = window.portfolioProjects.map(window.renderProjectCard).join('');
  }

  const skillList = document.querySelector('[data-skill-list]');
  if (skillList && Array.isArray(window.portfolioSkills)) {
    window.portfolioSkills.forEach((skill) => {
      const badge = document.createElement('span');
      badge.className = 'tag';
      badge.textContent = skill.title;
      skillList.append(badge);
    });
  }

  const skillCards = document.querySelector('[data-skill-cards]');
  if (skillCards && Array.isArray(window.portfolioSkills)) {
    window.portfolioSkills.forEach((skill) => {
      const card = document.createElement('article');
      const title = document.createElement('h3');
      const description = document.createElement('p');
      card.className = 'card';
      title.textContent = skill.title;
      description.textContent = skill.description;
      card.append(title, description);
      skillCards.append(card);
    });
  }

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    const result = window.ContactValidation.validateContact(values);
    const status = form.querySelector('[data-form-status]');

    form.querySelectorAll('[data-error-for]').forEach((node) => {
      node.textContent = result.errors[node.dataset.errorFor] || '';
    });

    if (!result.valid) {
      status.textContent = 'Please review the highlighted fields.';
      return;
    }

    status.textContent = 'Opening your email app…';
    window.location.href = window.ContactService.createMailtoUrl(values);
  });
});
