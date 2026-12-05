class CakeAdminSidebar extends HTMLElement {
  connectedCallback() {
    const activeTab = this.getAttribute('active') || 'overview';
    this.innerHTML = `
<aside id="app-sidebar" class="fixed top-0 left-0 bottom-0 w-[260px] bg-surface-container-low border-r border-outline-variant/30 flex flex-col justify-between z-50 overflow-hidden shadow-sm transition-all duration-300" style="background-color: rgb(252, 250, 246); border-right: 1px solid rgb(238, 233, 223);"><div class="flex flex-col h-full"><div class="p-space-md border-b border-outline-variant/30 flex items-center justify-between gap-space-sm"><div class="flex items-center gap-space-sm overflow-hidden"><div class="w-9 h-9 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 shadow-sm"><span class="material-symbols-outlined text-[22px]">cake</span></div><div class="flex flex-col sidebar-text-item"><span class="font-headline-sm text-[18px] text-primary tracking-tight font-semibold leading-tight truncate">Cake Planet</span><span class="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider font-bold truncate">HQ Operations</span></div></div><button id="sidebar-collapse-toggle" type="button" class="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors shrink-0" title="Toggle Sidebar"><span id="sidebar-collapse-icon" class="material-symbols-outlined text-[20px]">menu_open</span></button></div><div class="flex-1 overflow-y-auto py-space-sm px-space-xs flex flex-col gap-space-md"><div class="flex flex-col gap-1"><div class="px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-outline font-bold sidebar-section-header">Operations</div><a href="#" title="Overview" class="flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm"><div class="flex items-center gap-2.5 overflow-hidden"><span class="material-symbols-outlined text-[18px] shrink-0">dashboard</span><span class="sidebar-text-item truncate">Overview</span></div></a><a href="#" title="Dispatch Desk" class="flex items-center justify-between px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><div class="flex items-center gap-2.5 overflow-hidden"><span class="material-symbols-outlined text-[18px] shrink-0">local_shipping</span><span class="sidebar-text-item truncate">Dispatch Desk</span></div><span class="px-1.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[11px] font-bold shrink-0 sidebar-badge">14</span></a></div><div class="flex flex-col gap-1"><div class="px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-outline font-bold sidebar-section-header">Global Network</div><a href="#" title="City Pricing" class="flex items-center gap-2.5 px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><span class="material-symbols-outlined text-[18px] shrink-0">map</span><span class="sidebar-text-item truncate">City Pricing</span></a><a href="#" title="Bakery Directory" class="flex items-center justify-between px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><div class="flex items-center gap-2.5 overflow-hidden"><span class="material-symbols-outlined text-[18px] shrink-0">storefront</span><span class="sidebar-text-item truncate">Bakery Directory</span></div><span class="px-1.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-[11px] font-bold shrink-0 sidebar-badge">124</span></a></div><div class="flex flex-col gap-1"><div class="px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider text-outline font-bold sidebar-section-header">CRM &amp; Patrons</div><a href="#" title="Customer 360°" class="flex items-center gap-2.5 px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><span class="material-symbols-outlined text-[18px] shrink-0">contacts</span><span class="sidebar-text-item truncate">Customer 360°</span></a><a href="#" title="Occasions" class="flex items-center justify-between px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><div class="flex items-center gap-2.5 overflow-hidden"><span class="material-symbols-outlined text-[18px] shrink-0">event</span><span class="sidebar-text-item truncate">Occasions</span></div><span class="px-1.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-[11px] font-bold shrink-0 sidebar-badge">6</span></a><a href="#" title="Loyalty Desk" class="flex items-center gap-2.5 px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis"><span class="material-symbols-outlined text-[18px] shrink-0">reviews</span><span class="sidebar-text-item truncate">Loyalty Desk</span></a></div></div><div class="p-3 border-t border-outline-variant/30 bg-surface-container-low/80 flex items-center justify-between"><div class="flex items-center gap-2.5 overflow-hidden"><div class="relative shrink-0"><div class="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-body-sm shadow-sm">SJ</div><span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-secondary border-2 border-surface-container-low"></span></div><div class="flex flex-col sidebar-text-item overflow-hidden"><span class="font-title-md text-[13px] font-semibold text-on-surface leading-tight truncate">Sarah Jenkins</span><span class="font-label-sm text-[11px] text-on-surface-variant leading-tight truncate">Head of Operations</span></div></div><button class="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors shrink-0" title="Logout"><span class="material-symbols-outlined text-[18px]">logout</span></button></div></div></aside>
    `;

    // Map sidebar navigation links
    const links = this.querySelectorAll('nav a, div a');
    links.forEach(a => {
      const text = a.textContent.trim().toLowerCase();
      // Default inactive style
      a.className = "flex items-center justify-between px-3 py-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-[13px] font-medium leading-none whitespace-nowrap overflow-hidden text-ellipsis";

      if (text.includes('overview')) {
        a.href = "index.html";
        if (activeTab === 'overview' || activeTab === 'kpi') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('dispatch')) {
        a.href = "dispatch.html";
        if (activeTab === 'dispatch') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('pricing')) {
        a.href = "pricing.html";
        if (activeTab === 'pricing') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('directory')) {
        a.href = "partners.html";
        if (activeTab === 'partners' || activeTab === 'directory') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('customer 360')) {
        a.href = "crm-customers.html";
        if (activeTab === 'crm-customers' || activeTab === 'customers') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('occasions')) {
        a.href = "crm-occasions.html";
        if (activeTab === 'crm-occasions' || activeTab === 'occasions') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      } else if (text.includes('loyalty')) {
        a.href = "crm-loyalty.html";
        if (activeTab === 'crm-loyalty' || activeTab === 'loyalty') {
          a.className = "flex items-center justify-between px-3 py-2 rounded-full bg-primary-container text-on-primary font-medium text-[13px] leading-none whitespace-nowrap overflow-hidden text-ellipsis shadow-sm";
        }
      }
    });

    // Toggle collapse
    const toggleBtn = this.querySelector('#sidebar-collapse-toggle');
    const aside = this.querySelector('#app-sidebar');
    if (toggleBtn && aside) {
      toggleBtn.onclick = () => {
        aside.classList.toggle('w-[260px]');
        aside.classList.toggle('w-[76px]');
        const textItems = this.querySelectorAll('.sidebar-text-item, .sidebar-section-header, .sidebar-badge');
        textItems.forEach(el => el.classList.toggle('hidden'));
      };
    }

    // Logout
    const logoutBtn = this.querySelector('button[title="Logout"]');
    if (logoutBtn) logoutBtn.onclick = () => { window.location.href = "login.html"; };
  }
}
customElements.define('cake-admin-sidebar', CakeAdminSidebar);