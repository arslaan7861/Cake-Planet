class CakeMobileNav extends HTMLElement {
  connectedCallback() {
    const active = this.getAttribute('active') || 'home';

    this.innerHTML = `
      <nav class="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-lg border-t border-surface-container pb-safe shadow-[0_-4px_20px_rgba(42,30,23,0.06)]">
        <div class="h-16 px-6 flex items-center justify-around">
          <a href="home.html" class="flex flex-col items-center gap-1 ${active === 'home' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'} transition-colors">
            <span class="material-symbols-outlined text-[22px]">storefront</span>
            <span class="text-[10px] tracking-tight">Atelier</span>
          </a>
          <a href="builder.html" class="flex flex-col items-center gap-1 ${active === 'builder' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'} transition-colors">
            <span class="material-symbols-outlined text-[22px]">cake</span>
            <span class="text-[10px] tracking-tight">Customizer</span>
          </a>
          <a href="cart.html" class="flex flex-col items-center gap-1 ${active === 'cart' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'} transition-colors">
            <span class="material-symbols-outlined text-[22px]">shopping_bag</span>
            <span class="text-[10px] tracking-tight">Bag (2)</span>
          </a>
          <a href="tracker.html" class="flex flex-col items-center gap-1 ${active === 'tracker' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'} transition-colors">
            <span class="material-symbols-outlined text-[22px]">near_me</span>
            <span class="text-[10px] tracking-tight">Tracking</span>
          </a>
          <a href="rider-inspection.html" class="flex flex-col items-center gap-1 ${active === 'rider' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'} transition-colors">
            <span class="material-symbols-outlined text-[22px]">moped</span>
            <span class="text-[10px] tracking-tight">Rider App</span>
          </a>
        </div>
      </nav>
    `;
  }
}
customElements.define('cake-mobile-nav', CakeMobileNav);