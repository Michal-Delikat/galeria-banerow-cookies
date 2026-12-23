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
        <nav class="nav">
          <a href="index.html#galeria">Galeria</a>
          <a href="misja.html">Misja</a>
        </nav>
        <button class="nav-toggle" type="button">Menu</button>
      </header>
    `;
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
              Zbieram banery, które szanują odmowę. Znasz taki? Chcesz usunąć swój baner z galerii? Napisz:
              <a class="footer-link" href="mailto:kontakt@michaldelikat.com">kontakt@michaldelikat.com</a>.
            </p>
          </div>
          <div class="footer-col">
            <p class="footer-col-text">
              Banery należą do ich właścicieli i autorów i są prezentowane w celach
              informacyjnych i edukacyjnych wraz z własną oceną.
            </p>
          </div>
          <div class="footer-col">
            <p class="footer-col-text">
              <a class="footer-link" href="https://michaldelikat.com/polityka-prywatnosci/">Polityka prywatności</a>
            </p>
            <p class="footer-col-text footer-legal">
              Treści inne niż banery © 2026 Michał Delikat
            </p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
