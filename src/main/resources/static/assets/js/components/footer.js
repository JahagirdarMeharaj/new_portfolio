(function () {
  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const links = window.SiteNavigation.getLinks(window.location.pathname);
      const destinations = links.filter((link) => link.key !== 'home');

      this.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-inner">
            <p>© <span data-year></span> Meharaj Jahagirdar. All rights reserved.</p>
            <div class="footer-links">
              ${destinations.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}
            </div>
          </div>
        </footer>
      `;

      this.querySelector('[data-year]').textContent = new Date().getFullYear();
    }
  }

  if (window.customElements && !customElements.get('site-footer')) {
    customElements.define('site-footer', SiteFooter);
  }
})();
