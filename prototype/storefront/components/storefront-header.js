class CakeStorefrontHeader extends HTMLElement {
  connectedCallback() {
    const activeTab = this.getAttribute('active') || 'home';
    this.innerHTML = `
<header class="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container"><div class="max-w-[1360px] mx-auto px-margin-mobile lg:px-margin flex flex-col justify-between pt-space-xs pb-1"><div class="flex items-center justify-between gap-space-md h-16"><div class="flex items-center gap-space-lg flex-shrink-0"><a class="flex items-center gap-space-sm group" data-path="home" href="#"><img alt="Cake Planet Brand Logo" class="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6YuPiJwcWDCnFKfg-8-FYomsdTYKKiUZ8w5-rvvzOckORsRd5O64n3lXr-a1yJCVNAGEievlSK0a8MfqVaaoPgRn2qChZ7ojj-kFiAQ-9C2l1Ypq9nh_Wlm60JyRYthIDABRp-EB42OABRItEx-bHMMo1pFQHq1tGOPWvsub0_t3z09ZJZ9md7_pk4gvZoYEKYh-PVp7cE-I1jRPywFFfV0mDBIp-K2nbM3QlqHw"><div class="flex flex-col"><span class="font-display-md text-headline-sm tracking-tight text-primary">Cake Planet</span><span class="font-label-sm text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">HAUTE PÂTISSERIE &amp; ATELIER</span></div></a><button class="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant hover:border-primary text-on-surface hover:text-primary transition-all duration-200 text-left shadow-sm cursor-pointer"><span class="material-symbols-outlined text-[18px] text-primary">pin_drop</span><div class="flex items-center gap-1 font-label-md text-label-md"><span class="text-on-surface-variant text-[12px]">Delivering to</span><span class="font-semibold text-on-surface">Mumbai, Bandra West</span><span class="text-primary text-[12px] font-semibold underline ml-0.5">Change</span><span class="material-symbols-outlined text-[16px] text-on-surface-variant">expand_more</span></div></button></div><div class="flex-1 max-w-md mx-space-md hidden md:block"><div class="relative flex items-center w-full"><span class="material-symbols-outlined absolute left-3 text-on-surface-variant pointer-events-none text-[20px]">search</span><input class="w-full h-11 pl-10 pr-space-md rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/70 shadow-[inset_0_1px_3px_rgba(69,52,41,0.06)] focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Search Belgian truffle, croissants, macarons, custom cakes..." type="text"></div></div><div class="flex items-center gap-space-sm sm:gap-space-md flex-shrink-0"><label class="hidden lg:flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-secondary-container/40 border border-secondary/20 cursor-pointer transition-colors"><span class="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span><span class="font-label-md text-label-md text-on-secondary-container whitespace-nowrap">100% Eggless</span><input class="sr-only peer" type="checkbox"><div class="w-8 h-4.5 bg-surface-variant rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-secondary after:border-surface after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-secondary-fixed relative"></div></label><div class="flex items-center gap-space-xs"><button class="hidden sm:flex items-center gap-1 px-space-sm py-1 rounded-full border border-outline-variant hover:border-primary text-on-surface font-label-md text-label-md transition-colors"><span class="font-semibold">₹ INR</span><span class="material-symbols-outlined text-[16px]">expand_more</span></button><a aria-label="Curated Wishlist" class="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors" data-path="curated-wishlist" href="#"><span class="material-symbols-outlined text-[22px]">favorite</span></a><a class="flex items-center gap-space-xs px-space-md h-10 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md shadow-sm transition-all duration-200" data-path="shopping-bag" href="#"><span class="material-symbols-outlined text-[20px]">shopping_bag</span><span class="hidden sm:inline font-price-numeral text-[13px]">2 items • ₹1,498</span></a><div class="flex items-center ml-space-xs pl-space-xs"><a aria-label="Profile Concierge" class="block rounded-full ring-2 ring-primary/20 hover:ring-primary transition-all" data-path="atelier-concierge" href="#"><img alt="Profile" class="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQz2wOJZkAbCv3-jUFw33LAJEIxTLoFrUouxJ-4cjoZimurqNH2xN2dSgb7Ax5epuL_1kr4b6JvRvhfwJaAQwuf0hL0QSGG_hEqKeg9c6QREK1JtxSg2_dkZGbF--m1q-9_E0NryGrb2SQiKvHkDZGme5VvFrIndjyvqBvmMN8OEKbiovR9L7PwQGetHvpx89cved45XLAkUK1lXBmaPlce6Bv3AzKduNnKAhg_uU"></a></div></div></div></div><nav class="flex items-center justify-start lg:justify-between overflow-x-auto h-10 -mx-margin-mobile px-margin-mobile lg:-mx-margin lg:px-margin gap-space-lg text-[13px] border-t border-surface-container/60 pt-1"><a class="font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors" data-path="home" href="#">Home</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors" data-path="celebration-cakes" href="#">Celebration Cakes</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors" data-path="designer-tiers" href="#">Designer Tiers</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors" data-path="fresh-pastries-slices" href="#">Fresh Pastries &amp; Slices</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors" data-path="macarons-cookies" href="#">Macarons &amp; Cookies</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors" data-path="artisanal-bakes" href="#">Artisanal Bakes</a><a class="font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1" data-path="live-order-tracking" href="#"><span class="material-symbols-outlined text-[15px] text-secondary">near_me</span><span>Live Order Tracking</span></a></nav></div></header>
    `;

    // Link Brand Logo
    const logoLink = this.querySelector('a[data-path="home"]');
    if (logoLink) logoLink.href = "index.html";

    // City Button
    const cityBtn = this.querySelector('button:has(.material-symbols-outlined)');
    const cityText = this.querySelector('.font-semibold.text-on-surface');
    if (cityText) cityText.id = "storefront-header-city-text";
    if (cityBtn) {
      cityBtn.onclick = (e) => {
        e.preventDefault();
        const modal = document.querySelector('cake-storefront-city-modal');
        if (modal && modal.open) modal.open();
      };
    }

    // Eggless Switch
    const eggless = this.querySelector('input[type="checkbox"]');
    if (eggless) {
      eggless.checked = localStorage.getItem('cp_eggless') === 'true';
      eggless.onchange = (e) => {
        localStorage.setItem('cp_eggless', e.target.checked);
        window.dispatchEvent(new CustomEvent('egglessChanged', { detail: { isEggless: e.target.checked } }));
      };
    }

    // Wishlist & Cart Links
    const wishlist = this.querySelector('a[data-path="curated-wishlist"]');
    if (wishlist) wishlist.href = "catalog.html";
    const bag = this.querySelector('a[data-path="shopping-bag"]');
    if (bag) bag.href = "cart.html";
    const profile = this.querySelector('a[data-path="atelier-concierge"]');
    if (profile) profile.href = "login.html";

    // Sub-nav Links
    const navLinks = this.querySelectorAll('nav a');
    navLinks.forEach(a => {
      const p = a.getAttribute('data-path');
      a.className = "font-label-md text-label-md whitespace-nowrap pb-1 text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1";
      if (p === 'home') {
        a.href = "index.html";
        if (activeTab === 'home') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'celebration-cakes') {
        a.href = "catalog.html";
        if (activeTab === 'celebration-cakes' || activeTab === 'cakes') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'designer-tiers') {
        a.href = "product.html";
        if (activeTab === 'designer-tiers' || activeTab === 'customizer') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'fresh-pastries-slices') {
        a.href = "catalog.html?cat=pastries";
        if (activeTab === 'fresh-pastries-slices') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'macarons-cookies') {
        a.href = "catalog.html?cat=cookies";
        if (activeTab === 'macarons-cookies') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'artisanal-bakes') {
        a.href = "catalog.html?cat=bakes";
        if (activeTab === 'artisanal-bakes') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      } else if (p === 'live-order-tracking') {
        a.href = "tracker.html";
        if (activeTab === 'live-order-tracking' || activeTab === 'tracker') a.className = "font-label-md text-label-md whitespace-nowrap pb-1 font-bold text-primary border-b-2 border-primary transition-colors flex items-center gap-1";
      }
    });

    // Update location from storage
    const savedCity = localStorage.getItem('cp_city') || 'Mumbai, Bandra West';
    if (cityText) cityText.textContent = savedCity;
  }
}
customElements.define('cake-storefront-header', CakeStorefrontHeader);