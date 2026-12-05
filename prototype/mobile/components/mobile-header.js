class CakeMobileHeader extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute('title') || 'Cake Planet';
    const backUrl = this.getAttribute('back') || '';
    const showBack = this.getAttribute('no-back') !== 'true';

    this.innerHTML = `
      <header class="fixed top-0 w-full z-50 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(42,30,23,0.04)] border-b border-surface-container">
        <div class="h-16 px-4 flex items-center justify-between">
          <div class="flex items-center gap-2">
            ${showBack ? `
              <button aria-label="Go back" onclick="${backUrl ? `window.location.href='${backUrl}'` : 'history.back()'}" class="min-w-[44px] min-h-[44px] w-11 h-11 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors">
                <span class="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
            ` : `
              <span class="text-2xl mr-1">🎂</span>
            `}
            <h1 class="font-headline-sm text-headline-sm text-on-surface truncate font-semibold">${title}</h1>
          </div>
          <div class="flex items-center gap-2">
            <a href="cart.html" aria-label="Cart" class="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-surface-container-low text-primary flex items-center justify-center relative active:scale-95 transition-transform">
              <span class="material-symbols-outlined text-[20px]">shopping_bag</span>
              <span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary"></span>
            </a>
            <a href="index.html" class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </a>
          </div>
        </div>
      </header>
    `;
  }
}
customElements.define('cake-mobile-header', CakeMobileHeader);