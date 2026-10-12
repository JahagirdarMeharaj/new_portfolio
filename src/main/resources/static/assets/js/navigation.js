(function (root, factory) {
  const navigation = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = navigation;
  }

  if (root) {
    root.SiteNavigation = navigation;
  }
})(typeof window === 'undefined' ? null : window, function () {
  const pages = [
    { key: 'home', label: 'Home', file: 'index.html' },
    { key: 'projects', label: 'Projects', file: 'projects.html' },
    { key: 'about', label: 'About', file: 'about.html' },
    { key: 'contact', label: 'Contact', file: 'contact.html' }
  ];

  const isInsidePages = (pathname) => /\/pages\/[^/]*$/i.test(pathname);

  function getLinks(pathname) {
    const nested = isInsidePages(pathname);
    const currentFile = pathname.split('/').pop().toLowerCase();
    const base = nested ? '../' : '';

    return pages.map((page) => ({
      ...page,
      href: page.key === 'home' ? `${base}index.html` : `${base}pages/${page.file}`,
      active: currentFile === page.file
        || (page.key === 'home' && (!currentFile || currentFile === 'index.html'))
    }));
  }

  return { getLinks };
});
