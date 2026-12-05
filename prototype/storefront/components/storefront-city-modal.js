class CakeStorefrontCityModal extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<div class="fixed inset-0 z-50 flex items-center justify-center p-space-mobile sm:p-space-md bg-inverse-surface/40 backdrop-blur-md transition-all duration-300" id="location-modal-backdrop">
<!-- MODAL DIALOG CONTAINER -->
<div class="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-[0_20px_48px_-8px_rgba(42,30,23,0.22),0_4px_16px_rgba(42,30,23,0.06)] overflow-hidden transition-all duration-300 max-h-[92vh] flex flex-col" id="location-modal-card">
<!-- Top Decorative Gold Thread Header Accent -->
<div class="h-1.5 w-full bg-gradient-to-r from-tertiary-fixed-dim via-primary-container to-tertiary-fixed"></div>
<!-- Close Button -->
<button aria-label="Close location selector" class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-surface-container hover:bg-surface-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors focus:outline-none" id="close-modal-btn" type="button">
<span class="material-symbols-outlined text-[20px]">close</span>
</button>
<!-- Scrollable Modal Body -->
<div class="p-space-md sm:p-space-xl overflow-y-auto space-y-space-lg">
<!-- Header & Artisanal Emblem -->
<div class="text-center space-y-space-xs pt-1 sm:pt-0">
<div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-fixed/40 text-primary mb-space-xs shadow-inner">
<!-- Artisanal Cloche & Planetary Orbit Icon -->
<svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" viewBox="0 0 24 24">
<path d="M12 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="currentColor"></path>
<path d="M4 17h16"></path>
<path d="M5 17a7 7 0 0 1 14 0"></path>
<path d="M3 20h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2z"></path>
<ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="currentColor" stroke-dasharray="1 2.5" transform="rotate(-15 12 12)"></ellipse>
</svg>
</div>
<div class="flex items-center justify-center gap-1.5 text-tertiary">
<span class="material-symbols-outlined text-[16px]">stars</span>
<span class="font-label-sm text-label-sm uppercase tracking-widest font-bold">Fulfillment Concierge</span>
<span class="material-symbols-outlined text-[16px]">stars</span>
</div>
<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Where should we deliver sweetness today?
          </h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto leading-relaxed">
            Select your destination to view live kitchen batches, handcrafted designer tiers, and guaranteed temperature-controlled delivery slots.
          </p>
</div>
<!-- Location Search Input Container -->
<div class="space-y-space-xs">
<label class="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between" for="city-search">
<span>Find your delivery pin or district</span>
<span class="text-on-surface-variant font-normal text-[12px]">Coverage across 6 major hubs</span>
</label>
<div class="relative flex items-center bg-surface-container-low rounded-xl shadow-[inset_0_1px_3px_rgba(69,52,41,0.06)] hover:bg-surface-container transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface-container-lowest">
<span class="material-symbols-outlined pl-space-md text-on-surface-variant text-[22px] pointer-events-none">location_on</span>
<input class="w-full h-13 py-3 pl-3 pr-32 bg-transparent text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:outline-none" id="city-search" placeholder="Enter your delivery city, area, or pincode..." type="text" value="Mumbai, Bandra West">
<button class="absolute right-2 px-space-md py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-primary font-label-md text-label-md flex items-center gap-1 transition-all text-xs font-semibold shadow-sm active:scale-95" id="detect-location-btn" type="button">
<span class="material-symbols-outlined text-[15px] text-primary">near_me</span>
<span class="hidden sm:inline">Auto-detect</span>
</button>
</div>
</div>
<!-- Dynamic Engine Explanatory Notice -->
<div class="flex items-start gap-space-sm p-space-md rounded-xl bg-surface-container-low text-on-surface-variant shadow-sm">
<div class="w-7 h-7 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center flex-shrink-0 mt-0.5">
<span class="material-symbols-outlined text-[16px]">explore</span>
</div>
<p class="font-body-sm text-body-sm leading-relaxed">
<strong class="text-on-surface font-medium">Dynamic Live Kitchen Engine:</strong> Catalog availability, fresh daily bakes, and delivery slots update dynamically based on your selected city and flagship kitchen proximity.
          </p>
</div>
<!-- Quick Destination City Selection Grid -->
<div class="space-y-space-xs">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
              Popular Destination Hubs
            </span>
<span class="font-label-sm text-label-sm text-secondary flex items-center gap-1 font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-secondary inline-block"></span>
              All Hubs Operational
            </span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm" id="city-chip-grid">
<!-- Hub 1: Mumbai (Selected/Current) -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-primary-fixed/40 text-on-surface shadow-sm ring-2 ring-primary relative overflow-hidden" data-city="Mumbai" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">Mumbai</span>
<span class="chip-check material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-primary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">bolt</span>
<span>Flagship • 60m Express</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">Bandra Flagship Kitchen Hub</span>
</button>
<!-- Hub 2: Delhi NCR -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm relative overflow-hidden" data-city="Delhi NCR" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">Delhi NCR</span>
<span class="chip-check hidden material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-secondary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">local_shipping</span>
<span>Artisan Kitchen • Same Day</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">Mehrauli Kitchen Dispatch</span>
</button>
<!-- Hub 3: Bengaluru -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm relative overflow-hidden" data-city="Bengaluru" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">Bengaluru</span>
<span class="chip-check hidden material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-secondary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">local_shipping</span>
<span>Artisan Kitchen • Same Day</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">Indiranagar Atelier Studio</span>
</button>
<!-- Hub 4: Jaipur -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm relative overflow-hidden" data-city="Jaipur" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">Jaipur</span>
<span class="chip-check hidden material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-tertiary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">schedule</span>
<span>Boutique Partner • Next Day</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">C-Scheme Cold Chain Vault</span>
</button>
<!-- Hub 5: Dubai -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm relative overflow-hidden" data-city="Dubai" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">Dubai</span>
<span class="chip-check hidden material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-primary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">flight_takeoff</span>
<span>Global Suite • 24h Express</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">DIFC Luxury Gifting Cellar</span>
</button>
<!-- Hub 6: London -->
<button class="city-chip group flex flex-col items-start p-space-md rounded-xl text-left transition-all duration-200 bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm relative overflow-hidden" data-city="London" type="button">
<div class="w-full flex items-center justify-between mb-1">
<span class="font-title-md text-title-md font-bold text-on-surface">London</span>
<span class="chip-check hidden material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="inline-flex items-center gap-1 text-[11px] font-label-sm font-semibold text-primary uppercase tracking-tight">
<span class="material-symbols-outlined text-[14px]">flight_takeoff</span>
<span>Global Suite • 48h Courier</span>
</div>
<span class="text-[12px] font-body-sm text-on-surface-variant mt-1">Mayfair Workshop Partner</span>
</button>
</div>
</div>
<!-- Dual Fulfillment Model Transparency Note -->
<div class="p-space-md rounded-xl bg-surface-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm text-on-surface-variant">
<div class="flex items-center gap-space-sm">
<span class="material-symbols-outlined text-primary text-[20px]">verified_user</span>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Dual Delivery Architecture</span>
<span class="font-body-sm text-body-sm text-on-surface-variant">Direct flagship kitchen batches or vetted multi-city pastry ateliers under blind cold-chain audit.</span>
</div>
</div>
<a class="font-label-sm text-label-sm text-primary font-bold hover:underline whitespace-nowrap self-end sm:self-center" href="#">
            Cold-Chain Policy →
          </a>
</div>
</div>
<!-- Modal Fixed Sticky Footer -->
<div class="p-space-md sm:px-space-xl sm:py-space-md bg-surface-container-low flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-space-md shadow-[0_-4px_16px_rgba(42,30,23,0.04)]"><div class="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm leading-snug flex-wrap"><span class="w-2.5 h-2.5 rounded-full bg-secondary inline-block animate-pulse flex-shrink-0"></span><span class="break-words">Selected: <strong class="text-on-surface font-semibold" id="selected-city-label">Mumbai (Bandra West)</strong></span></div><button class="w-full sm:w-auto h-12 px-space-xl rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider font-bold shadow-[0_8px_20px_-4px_rgba(184,50,79,0.35)] hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap flex-shrink-0" id="confirm-destination-btn" type="button"><span>Confirm Destination &amp; Explore Menu</span><span class="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span></button></div>
</div>
</div>
    `;

    const backdrop = this.querySelector('#location-modal-backdrop');
    if (backdrop) backdrop.style.display = 'none';

    const closeBtn = this.querySelector('#close-modal-btn');
    if (closeBtn) closeBtn.onclick = () => this.close();

    const confirmBtn = this.querySelector('#confirm-destination-btn');
    const selectedLabel = this.querySelector('#selected-city-label');
    const searchInput = this.querySelector('#city-search');

    if (confirmBtn) {
      confirmBtn.onclick = () => {
        const city = selectedLabel ? selectedLabel.textContent.trim() : 'Mumbai, Bandra West';
        localStorage.setItem('cp_city', city);
        const headerCity = document.getElementById('storefront-header-city-text');
        if (headerCity) headerCity.textContent = city;
        const heroLoc = document.getElementById('heroDeliveryLocation');
        if (heroLoc) heroLoc.textContent = 'Delivering to ' + city;
        window.dispatchEvent(new CustomEvent('cityChanged', { detail: { city } }));
        this.close();
      };
    }

    const chips = this.querySelectorAll('.city-chip');
    chips.forEach(chip => {
      chip.onclick = () => {
        const name = chip.getAttribute('data-city');
        chips.forEach(c => {
          c.classList.remove('bg-primary-fixed/40', 'ring-2', 'ring-primary');
          c.classList.add('bg-surface-container');
          const check = c.querySelector('.chip-check');
          if (check) check.classList.add('hidden');
        });
        chip.classList.add('bg-primary-fixed/40', 'ring-2', 'ring-primary');
        chip.classList.remove('bg-surface-container');
        const activeCheck = chip.querySelector('.chip-check');
        if (activeCheck) activeCheck.classList.remove('hidden');

        let fullVal = name;
        if (name === 'Mumbai') fullVal = 'Mumbai, Bandra West';
        else if (name === 'Delhi NCR') fullVal = 'Delhi NCR, Mehrauli';
        else if (name === 'Bengaluru') fullVal = 'Bengaluru, Indiranagar';
        else if (name === 'Dubai') fullVal = 'Dubai, DIFC';
        else if (name === 'London') fullVal = 'London, Mayfair';

        if (searchInput) searchInput.value = fullVal;
        if (selectedLabel) selectedLabel.textContent = fullVal;
      };
    });

    const detectBtn = this.querySelector('#detect-location-btn');
    if (detectBtn) {
      detectBtn.onclick = () => {
        detectBtn.innerHTML = '<span class="material-symbols-outlined text-[15px] animate-spin">refresh</span> Detecting...';
        setTimeout(() => {
          const loc = 'Mumbai, Bandra West (GPS)';
          if (searchInput) searchInput.value = loc;
          if (selectedLabel) selectedLabel.textContent = loc;
          detectBtn.innerHTML = '<span class="material-symbols-outlined text-[15px] text-secondary">check</span> Located';
          setTimeout(() => {
            detectBtn.innerHTML = '<span class="material-symbols-outlined text-[15px] text-primary">near_me</span> <span class="hidden sm:inline">Auto-detect</span>';
          }, 2000);
        }, 600);
      };
    }
  }

  open() {
    const backdrop = this.querySelector('#location-modal-backdrop');
    if (backdrop) {
      backdrop.style.display = 'flex';
      backdrop.classList.remove('opacity-0', 'pointer-events-none');
    }
  }

  close() {
    const backdrop = this.querySelector('#location-modal-backdrop');
    if (backdrop) {
      backdrop.classList.add('opacity-0', 'pointer-events-none');
      setTimeout(() => backdrop.style.display = 'none', 250);
    }
  }
}
customElements.define('cake-storefront-city-modal', CakeStorefrontCityModal);