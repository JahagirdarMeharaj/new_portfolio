(function () {
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const links = window.SiteNavigation.getLinks(window.location.pathname);
      const nested = /\/pages\/[^/]*$/i.test(window.location.pathname);
      const base = nested ? '../' : '';

      this.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a class="brand" href="${base}index.html" aria-label="Meharaj Jahagirdar home">
              <img class="brand-mark" src="/assets/images/mjlogo.webp" alt="" />
              <span class="brand-copy">
                <span class="brand-name">MEHARAJ</span>
                <span class="brand-role">JAVA &amp; FULL STACK DEVELOPER</span>
              </span>
            </a>
            <button
              class="menu-toggle"
              type="button"
              aria-label="Open navigation"
              aria-expanded="false"
              aria-controls="main-navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <nav class="nav" id="main-navigation" aria-label="Main navigation">
              ${links.map((link) => `
                <a href="${link.href}"${link.active ? ' class="active" aria-current="page"' : ''}>${link.label}</a>
              `).join('')}
            </nav>
          </div>
        </header>
      `;

      const toggle = this.querySelector('.menu-toggle');
      const header = this.querySelector('.site-header');
      const closeMenu = () => {
        header.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      };

      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        header.classList.toggle('menu-open', !isOpen);
        toggle.setAttribute('aria-expanded', String(!isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      });

      this.querySelectorAll('.nav a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      this.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeMenu();
          toggle.focus();
        }
      });
    }
  }

  if (window.customElements && !customElements.get('site-header')) {
    customElements.define('site-header', SiteHeader);
  }
})();
