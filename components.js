class SiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '';
    this.innerHTML = `
      <header class="site-header">
        <a class="logo" href="/">
          <span>Galeria banerów</span>
          <span>cookies</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav class="nav" id="site-nav">
          <a href="/index.html">Galeria</a>
          <a href="/misja.html">Misja</a>
        </nav>
      </header>
    `;

    var header = this.querySelector('.site-header');
    var toggle = this.querySelector('.nav-toggle');
    var nav = this.querySelector('.nav');

    function updateHeaderHeight() {
      document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    }

    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    window.addEventListener('load', updateHeaderHeight);

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Zamknij' : 'Menu';
    }

    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = '';
    this.innerHTML = `
      <footer class="site-footer">
        <div class="footer-grid">
          <div class="footer-col">
            <p class="footer-col-text">
              Zbieram banery, które szanują odmowę, i prezentuję je w celach informacyjnych
              i edukacyjnych. Znasz taki baner? Napisz na
              <a class="footer-link" href="mailto:kontakt@michaldelikat.com">kontakt@michaldelikat.com</a>.
            </p>
          </div>
          <div class="footer-col">
            <p class="footer-col-text">
              Prawa do banerów należą do ich właścicieli i autorów. Chcesz usunąć swój baner
              z galerii? Napisz na
              <a class="footer-link" href="mailto:kontakt@michaldelikat.com">kontakt@michaldelikat.com</a>.
            </p>
          </div>
          <div class="footer-col">
            <p class="footer-col-text">
              Treści inne niż banery © 2026 Michał Delikat
            </p>
            <p class="footer-col-text footer-legal">
              <a class="footer-link" href="https://michaldelikat.com/polityka-prywatnosci/">Polityka prywatności</a>
            </p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
