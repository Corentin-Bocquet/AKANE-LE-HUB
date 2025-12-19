/**
 * Akane Le Hub - Core Engine (Vanilla JS)
 */

// --- CONFIG & INITIAL DATA ---
const DEFAULT_DATA = {
  config: {
    name: "Akane Le Hub",
    version: "1.2.0",
    lastUpdated: new Date().toISOString(),
    legal: {
      companyName: "Akane Patrimoine SAS",
      siren: "888 888 888",
      address: "6 Place de la Madeleine, 75008 Paris",
      email: "contact@akane-patrimoine.com",
      director: "Jean-Philippe Akane",
      host: "GitHub Pages / Netlify"
    }
  },
  partners: [
    {
      id: "part_interinvest",
      name: "Inter Invest",
      url: "https://www.inter-invest.fr/connexion",
      logo: "https://logo.clearbit.com/inter-invest.fr",
      favorite: true
    },
    {
      id: "part_primonial_cgpi",
      name: "Primonial CGPI",
      url: "https://auth.primonial.fr/auth/realms/REALM-PRIMONIAL-CGPI/protocol/openid-connect/auth?client_id=api-hub&redirect_uri=https%3A%2F%2Fpartenaires.primonial.fr%2F%23%2F&state=f547a925-9e5d-4bdc-8a1b-e09699164e31&response_mode=fragment&response_type=code&scope=openid&nonce=c22491e5-3ed1-45bf-840d-f4eea8e63f79",
      logo: "https://logo.clearbit.com/primonial.fr",
      favorite: true
    },
    {
      id: "part_cardif",
      name: "Finagora (Cardif)",
      url: "https://finagora.cardif.fr/fr/web/finagora/login",
      logo: "https://logo.clearbit.com/cardif.fr",
      favorite: true
    },
    {
      id: "part_lecloud",
      name: "Le Cloud (Primonial)",
      url: "https://auth2.primonial.fr/auth/realms/clhub/protocol/openid-connect/auth?client_id=app-web-lecloud&response_type=code&scope=openid%20email%20profile&redirect_uri=https%3A//lecloud.lofficebyprimonial.fr/openid-connect/keycloak&state=2Mq7QwkBLYqyLekbeSg9i7UU-OSacTomF4ivjvSRHRQ",
      logo: "https://logo.clearbit.com/primonialreim.com",
      favorite: true
    },
    {
      id: "part_o2s",
      name: "O2S (Harvest)",
      url: "https://auth.harvest.fr/auth/realms/AppUsers/protocol/openid-connect/auth?client_id=o2s-app&state=e4b4f8bafee718e83aee39814654f7b4b80c57c49fa8b6a0cad0dce91f92c884&redirect_uri=https%3A%2F%2Fwww.office2s.com%2Foffice2s%2F&response_type=code",
      logo: "https://logo.clearbit.com/harvest.fr",
      favorite: true
    },
    {
      id: "part_swisslife",
      name: "SwissLife / Eres",
      url: "https://adfs.swisslife.fr/adfs/ls/?SAMLRequest=fZHLbsIwEEX3%2FYrIeyexSyC1SBAqQkJtNzy66AaZZEItxXbqcfr6%2BppQJLrpxpJHd%2BbOnDudfeo2egeHypqCsDglEZjK1socC7LbLmlOZuXNFKVueSfmvX81a3jrAX00RwTnQ9%2B9NdhrcBtw76qC3fqxIK%2FedyiSBFtGO6XT8DpbxzIMiKGnFRjvZEtZLLX8tsHxaJS3cWV1Mnglqu4cYBdGA4kWwU8Z6YclL6Nl3WCMHwqxVQ3EjRsqSYsJiVaLguzvDoeqrvKG5jC6paNxPqKSsQnNOQeZSc4mBxakiD2sDHppfEF4yjPKUsrvtiwT6UikWczH2QuJni%2BQ%2BAlSwGZQnLEUpHdGWIkKhZEaUPhKbOZPjyJIRbjb28q2pDxTFIOhi5bWaen%2F7z1VVE2bQSoCM%2BW%2F%2Fnj%2F3y4vCZHyJDujFr%2BsBXbiOon9Ub%2BNJXuoF9PketHy9%2Fs3%2FfIH&RelayState=H4sIAAAAAAAAAE2Q3W6jMBCF38XXMYnNn-EuKs02JOkWJbTRripkjE0gBvOXoGa1777Tu70ZfdJ854w0fxBHIZI3LGQ7DVxjkpVN73GyKyK0QDks19HmCCgAXSkLh4nGvgp2u971pIhyHCLqFoQChMs0dWO4XM7zbI1zNY66UtK00lLDknfVUpuy-nYluMIUElABHteHPWCJwt_IdLKtCvS5QBfY3O7C9fjHOUmVeTllz_Hwuo8O9WPTs5l2md7UXypbc1WRFAoqSOBE61992s1n38192u_iW3yN78dLetq_l_Xafu5l8_L1NEYOJOrv69T1AK-ATfYzEV0Sky0LTulb-bpLksPxPKXbx9uh4lH-Q3w8UukovYWEhsSoCe6qZgVzMIXFb9PF-v-dFm_4w7TClG01GUuYBoINConvEd9dUcddoA6FiutRLtAAjbZaedTOXSxyVmBH0QAHPuWYuoQJGVDmMQUdE6hZkOeiEExhJh0bOx5zMCfEx4xSyV1OiZ8TcO_w2M-__wDYgQqu7AEAAA.H4sIAAAAAAAAAAEgAN__ctiPGDIwuVjZVEYlpLmkBJNUq6RY4gnm_J39tQghE5DfRJwCIAAAAA.3",
      logo: "https://logo.clearbit.com/swisslife.fr",
      favorite: true
    },
    {
      id: "part_eres",
      name: "Eres",
      url: "https://extranet.eres-group.com/user/login",
      logo: "https://logo.clearbit.com/eres-group.com",
      favorite: true
    }
  ],
  categories: [
    {
      id: "cat_adequation",
      name: "Suivi d'adéquation",
      description: "Conformité et analyse des profils risques clients",
      iconName: "Scale",
      tools: [
        {
          id: "tool_profil_risque",
          title: "Calculateur Profil Risque",
          description: "Détermination du score d'aversion au risque selon la directive MIFID II.",
          url: "https://ai.studio/apps/drive/1OWTmYnP0TA9RHoubXFXycAqXSY2n6L17?fullscreenApplet=true",
          tags: ["Conformité", "Client"],
          status: "live"
        },
        {
          id: "tool_sim_retraite",
          title: "Simulateur Retraite",
          description: "Projection des flux de revenus futurs basée sur les tables de mortalité.",
          url: "#",
          tags: ["Simulation", "Long terme"],
          status: "beta"
        }
      ]
    },
    {
      id: "cat_immo",
      name: "Immobilier & SCPI",
      description: "Outils de calcul de rendement locatif et démembrement",
      iconName: "Building",
      tools: []
    },
    {
      id: "cat_fisc",
      name: "Fiscalité",
      description: "IR, IFI et optimisations fiscales",
      iconName: "Calculator",
      tools: []
    }
  ]
};

// --- STATE MANAGEMENT ---
const state = {
  data: DEFAULT_DATA,
  activeCategoryId: null, // null = overview, 'partners' = partners view, else category ID
  searchQuery: '',
  isEditing: false,
  isSettingsOpen: false,
  isLoading: true
};

// --- CORE FUNCTIONS ---

async function init() {
  try {
    const response = await fetch('./data.json');
    if (response.ok) {
      state.data = await response.json();
    }
  } catch (err) {
    console.warn('Using fallback data', err);
    const saved = localStorage.getItem('akane_hub_data');
    if (saved) state.data = JSON.parse(saved);
  } finally {
    state.isLoading = false;
    render();
  }
}

function save() {
  localStorage.setItem('akane_hub_data', JSON.stringify(state.data));
  render();
}

// --- GLOBAL ACTIONS EXPOSED TO WINDOW ---

window.hub = {
  setSearch: (val) => {
    state.searchQuery = val;
    render();
    const input = document.getElementById('search-input');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  },
  toggleEdit: () => {
    state.isEditing = !state.isEditing;
    render();
  },
  toggleSettings: (open) => {
    state.isSettingsOpen = open;
    render();
  },
  selectCategory: (id) => {
    state.activeCategoryId = id;
    render();
  },
  addCategory: () => {
    state.data.categories.push({
      id: `cat_${Date.now()}`,
      name: "Nouveau Dossier",
      description: "Description du dossier...",
      iconName: "Folder",
      tools: []
    });
    save();
  },
  deleteCategory: (id, e) => {
    e.stopPropagation();
    if (!confirm("Supprimer ce dossier et ses outils ?")) return;
    state.data.categories = state.data.categories.filter(c => c.id !== id);
    if (state.activeCategoryId === id) state.activeCategoryId = null;
    save();
  },
  updateCategory: (id, field, val) => {
    const cat = state.data.categories.find(c => c.id === id);
    if (cat) {
      cat[field] = val;
      localStorage.setItem('akane_hub_data', JSON.stringify(state.data));
    }
  },
  addTool: (catId) => {
    const cat = state.data.categories.find(c => c.id === catId);
    if (cat) {
      cat.tools.unshift({
        id: `tool_${Date.now()}`,
        title: "Nouvel Outil",
        description: "Description de l'outil...",
        url: "https://",
        tags: ["Nouveau"],
        status: "new"
      });
      save();
    }
  },
  updateTool: (catId, toolId, field, val) => {
    const cat = state.data.categories.find(c => c.id === catId);
    if (cat) {
      const tool = cat.tools.find(t => t.id === toolId);
      if (tool) {
        tool[field] = val;
        localStorage.setItem('akane_hub_data', JSON.stringify(state.data));
      }
    }
  },
  deleteTool: (catId, toolId) => {
    if (!confirm("Supprimer cet outil ?")) return;
    const cat = state.data.categories.find(c => c.id === catId);
    if (cat) {
      cat.tools = cat.tools.filter(t => t.id !== toolId);
      save();
    }
  },
  // --- PARTNER ACTIONS ---
  addPartner: () => {
    if (!state.data.partners) state.data.partners = [];
    state.data.partners.unshift({
      id: `part_${Date.now()}`,
      name: "Nouveau Partenaire",
      url: "https://",
      logo: "https://logo.clearbit.com/google.com",
      favorite: false
    });
    save();
  },
  updatePartner: (id, field, val) => {
    const part = state.data.partners.find(p => p.id === id);
    if (part) {
      part[field] = val;
      localStorage.setItem('akane_hub_data', JSON.stringify(state.data));
    }
  },
  deletePartner: (id) => {
    if (!confirm("Supprimer ce partenaire ?")) return;
    state.data.partners = state.data.partners.filter(p => p.id !== id);
    save();
  },
  // --- EXPORT/IMPORT ---
  exportData: () => {
    const dataStr = JSON.stringify(state.data, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = "data.json"; a.click();
    URL.revokeObjectURL(url);
  },
  triggerImport: () => {
    const el = document.getElementById('import-file');
    if (el) el.click();
  },
  handleImport: (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        if (ev.target && ev.target.result) {
          state.data = JSON.parse(ev.target.result);
          save();
          alert("Import réussi !");
        }
      } catch (err) { alert("Fichier invalide."); }
    };
    reader.readAsText(file);
  }
};

// --- RENDERING ENGINE ---

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  if (state.isLoading) {
    root.innerHTML = `<div class="min-h-screen flex items-center justify-center text-akane-teal">Initialisation...</div>`;
    return;
  }

  const query = state.searchQuery.toLowerCase();
  
  // Filtering Logic
  const filteredCats = state.data.categories.filter(c => 
    !query || c.name.toLowerCase().includes(query) || 
    c.tools.some(t => t.title.toLowerCase().includes(query) || t.tags.some(tag => tag.toLowerCase().includes(query)))
  );

  const filteredPartners = (state.data.partners || []).filter(p => 
     !query || p.name.toLowerCase().includes(query)
  );

  const activeCat = state.data.categories.find(c => c.id === state.activeCategoryId);
  const isPartnersView = state.activeCategoryId === 'partners';

  root.innerHTML = `
    <!-- Header -->
    <header class="fixed top-0 left-0 right-0 z-50 glass-header">
      <div class="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-akane-limeOriginal to-akane-tealLight flex items-center justify-center text-akane-darker font-bold text-xl shadow-lg">A</div>
          <div class="hidden md:block">
            <h1 class="font-bold text-lg text-white">${state.data.config.name}</h1>
            <p class="text-[10px] text-akane-tealLight uppercase tracking-widest font-bold">Portail Interne</p>
          </div>
        </div>

        <div class="flex-1 max-w-md mx-4 relative">
          <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4"></i>
          <input id="search-input" type="text" placeholder="Rechercher..." value="${state.searchQuery}" oninput="window.hub.setSearch(this.value)" class="w-full bg-white/10 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:bg-white/20 text-white placeholder:text-white/30 text-sm" />
        </div>

        <div class="flex items-center gap-2">
          <button onclick="window.hub.toggleEdit()" class="p-2 rounded-full transition-all ${state.isEditing ? 'bg-akane-limeOriginal text-akane-darker' : 'hover:bg-white/10 text-white'}"><i data-lucide="edit-3" class="w-5 h-5"></i></button>
          <button onclick="window.hub.toggleSettings(true)" class="p-2 hover:bg-white/10 rounded-full text-white"><i data-lucide="settings" class="w-5 h-5"></i></button>
        </div>
      </div>
    </header>

    <main class="pt-28 pb-20 max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8">
      <!-- Sidebar -->
      <aside class="w-full md:w-64 flex-shrink-0 space-y-4">
        <div class="glass-panel rounded-2xl p-4 sticky top-28 bg-white/50 border border-white/60">
          <h2 class="text-[10px] font-bold text-akane-teal uppercase tracking-widest mb-4 px-2">Navigation</h2>
          <nav class="space-y-1">
            <button onclick="window.hub.selectCategory(null)" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${state.activeCategoryId === null ? 'bg-akane-teal/10 text-akane-dark font-bold' : 'text-slate-500 hover:bg-white/50'}">
              <i data-lucide="layout-grid" class="w-4 h-4"></i> Vue d'ensemble
            </button>
            
            <div class="h-px bg-slate-200 my-2"></div>
            
            <button onclick="window.hub.selectCategory('partners')" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${state.activeCategoryId === 'partners' ? 'bg-akane-teal/10 text-akane-dark font-bold' : 'text-slate-500 hover:bg-white/50'}">
              <i data-lucide="users" class="w-4 h-4"></i> Partenaires
            </button>

            <div class="h-px bg-slate-200 my-2"></div>

            ${filteredCats.map(cat => `
              <button onclick="window.hub.selectCategory('${cat.id}')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm group transition-all ${state.activeCategoryId === cat.id ? 'bg-akane-teal/10 text-akane-dark font-bold' : 'text-slate-500 hover:bg-white/50'}">
                <div class="flex items-center gap-3 truncate w-full">
                  <i data-lucide="folder" class="w-4 h-4 ${state.activeCategoryId === cat.id ? 'text-akane-teal fill-current' : ''}"></i>
                  ${state.isEditing ? `<input value="${cat.name}" oninput="window.hub.updateCategory('${cat.id}', 'name', this.value)" onclick="event.stopPropagation()" class="bg-transparent border-b border-slate-300 w-full outline-none" />` : `<span class="truncate">${cat.name}</span>`}
                </div>
                ${state.isEditing ? `<i data-lucide="trash-2" class="w-3.5 h-3.5 text-red-400" onclick="window.hub.deleteCategory('${cat.id}', event)"></i>` : ''}
              </button>
            `).join('')}
            ${state.isEditing ? `<button onclick="window.hub.addCategory()" class="w-full mt-2 border border-dashed border-slate-300 rounded-lg p-2 text-xs text-slate-400 hover:border-akane-teal hover:text-akane-teal transition-all"><i data-lucide="plus" class="w-3.5 h-3.5 inline mr-1"></i>Nouveau Dossier</button>` : ''}
          </nav>
        </div>
      </aside>

      <!-- Main Section -->
      <section class="flex-1">
        
        ${isPartnersView ? `
          <!-- VIEW: PARTNERS -->
          <div class="mb-8">
             <h2 class="text-3xl font-light text-akane-darker mb-2">
              <span class="liquid-text font-bold">Nos Partenaires</span>
             </h2>
             <p class="text-slate-500 text-sm max-w-2xl">Accès rapide aux extranets de nos partenaires assureurs, bancaires et immobiliers.</p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
             ${filteredPartners.map(p => `
               <div class="glass-card rounded-xl p-4 flex flex-col items-center justify-center text-center group hover:shadow-lg relative min-h-[160px]">
                 ${state.isEditing ? `
                   <button onclick="window.hub.deletePartner('${p.id}')" class="absolute top-2 right-2 text-red-300 hover:text-red-500 z-20"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                   <div class="w-full space-y-2 mt-2">
                     <div class="w-16 h-16 mx-auto mb-2 bg-white rounded-full p-2 shadow-sm flex items-center justify-center overflow-hidden">
                       <img src="${p.logo}" alt="${p.name}" class="max-w-full max-h-full object-contain" onerror="this.src='https://via.placeholder.com/64?text=${p.name[0]}'" />
                     </div>
                     <input class="w-full text-xs text-center border-b bg-transparent" value="${p.name}" oninput="window.hub.updatePartner('${p.id}', 'name', this.value)" />
                     <input class="w-full text-[10px] text-center border-b bg-transparent text-slate-400" value="${p.url}" oninput="window.hub.updatePartner('${p.id}', 'url', this.value)" />
                     <input class="w-full text-[10px] text-center border-b bg-transparent text-slate-400" value="${p.logo}" oninput="window.hub.updatePartner('${p.id}', 'logo', this.value)" placeholder="URL Logo" />
                   </div>
                 ` : `
                   <a href="${p.url}" target="_blank" class="block w-full h-full flex flex-col items-center justify-center">
                     <div class="w-20 h-20 mb-4 bg-white rounded-full p-3 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                       <img src="${p.logo}" alt="${p.name}" class="max-w-full max-h-full object-contain" onerror="this.src='https://via.placeholder.com/64?text=${p.name[0]}'" />
                     </div>
                     <h3 class="font-bold text-slate-700 group-hover:text-akane-teal transition-colors">${p.name}</h3>
                     <span class="text-xs text-slate-400 mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">Accéder <i data-lucide="external-link" class="w-3 h-3"></i></span>
                   </a>
                 `}
               </div>
             `).join('')}
             ${state.isEditing ? `
               <button onclick="window.hub.addPartner()" class="glass-card rounded-xl p-4 border-dashed border-2 border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-akane-teal hover:text-akane-teal transition-all min-h-[160px]">
                 <i data-lucide="plus" class="w-8 h-8 mb-2"></i>
                 <span class="text-xs font-bold">Ajouter</span>
               </button>
             ` : ''}
          </div>

        ` : !state.activeCategoryId ? `
          
          <!-- VIEW: OVERVIEW -->
          <div class="mb-8">
             <h2 class="text-3xl font-light text-akane-darker mb-2">
              Bienvenue sur <span class="font-bold text-akane-teal">Le Hub</span>
             </h2>
             <p class="text-slate-500 text-sm max-w-2xl">Votre portail centralisé pour tous les outils Akane Patrimoine.</p>
          </div>

          <!-- Quick Partners Access (Favorites) -->
          <div class="mb-8">
             <h3 class="text-xs font-bold text-akane-teal uppercase tracking-widest mb-4 flex items-center gap-2"><i data-lucide="star" class="w-4 h-4"></i> Accès Rapides</h3>
             <div class="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
               ${(state.data.partners || []).filter(p => p.favorite).map(p => `
                 <a href="${p.url}" target="_blank" class="flex-shrink-0 w-32 h-24 glass-card rounded-xl p-3 flex flex-col items-center justify-center hover:shadow-md transition-all group bg-white/40">
                   <img src="${p.logo}" class="h-8 w-auto mb-2 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all" />
                   <span class="text-xs font-medium text-slate-600 group-hover:text-akane-dark text-center leading-tight">${p.name}</span>
                 </a>
               `).join('')}
               <button onclick="window.hub.selectCategory('partners')" class="flex-shrink-0 w-24 h-24 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:text-akane-teal hover:border-akane-teal transition-all">
                  <span class="text-xs font-bold">Voir tout</span>
               </button>
             </div>
          </div>

          <!-- Categories Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${filteredCats.map(cat => `
              <div onclick="window.hub.selectCategory('${cat.id}')" class="glass-card rounded-2xl p-6 cursor-pointer group relative overflow-hidden">
                <i data-lucide="folder" class="absolute -right-6 -top-6 w-32 h-32 text-slate-100 group-hover:text-akane-teal/5 transition-colors" stroke-width="1"></i>
                <div class="relative z-10">
                  <div class="w-10 h-10 rounded-lg bg-akane-teal/10 flex items-center justify-center text-akane-teal mb-4 group-hover:bg-akane-teal group-hover:text-white transition-all shadow-sm"><i data-lucide="folder" class="w-5 h-5"></i></div>
                  <h3 class="text-xl font-bold text-akane-dark mb-1">${cat.name}</h3>
                  <p class="text-sm text-slate-500">${cat.description}</p>
                </div>
              </div>
            `).join('')}
          </div>

        ` : `
          
          <!-- VIEW: CATEGORY TOOLS -->
          <div class="mb-8">
             <h2 class="text-3xl font-light text-akane-darker mb-2">
              <span class="liquid-text font-bold">${activeCat.name}</span>
             </h2>
             <p class="text-slate-500 text-sm max-w-2xl">${activeCat.description}</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${activeCat.tools.map(tool => `
              <div class="glass-card rounded-2xl p-1 flex flex-col h-full group">
                <div class="h-32 rounded-xl bg-gradient-to-br from-akane-dark to-akane-teal w-full relative overflow-hidden">
                  <div class="absolute inset-0 opacity-20 mix-blend-overlay animate-blob"><svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="40" fill="#fcfb53" /></svg></div>
                  <div class="absolute top-3 left-3 flex gap-1">
                    ${tool.status === 'beta' ? `<span class="text-[8px] font-bold bg-purple-500 text-white px-2 py-0.5 rounded">BÊTA</span>` : ''}
                    ${tool.status === 'new' ? `<span class="text-[8px] font-bold bg-akane-limeOriginal text-akane-darker px-2 py-0.5 rounded">NOUVEAU</span>` : ''}
                  </div>
                </div>
                <div class="p-5 flex flex-col flex-1">
                  ${state.isEditing ? `
                    <div class="space-y-2 mb-4">
                      <input class="w-full text-sm font-bold bg-slate-50 border-b p-1 outline-none" value="${tool.title}" oninput="window.hub.updateTool('${activeCat.id}', '${tool.id}', 'title', this.value)" />
                      <input class="w-full text-xs text-slate-500 bg-slate-50 border-b p-1 outline-none" value="${tool.description}" oninput="window.hub.updateTool('${activeCat.id}', '${tool.id}', 'description', this.value)" />
                      <input class="w-full text-[10px] text-akane-teal bg-slate-50 border-b p-1 outline-none" value="${tool.url}" oninput="window.hub.updateTool('${activeCat.id}', '${tool.id}', 'url', this.value)" />
                    </div>
                  ` : `
                    <h3 class="font-bold text-slate-800 mb-1">${tool.title}</h3>
                    <p class="text-xs text-slate-500 line-clamp-2 mb-4">${tool.description}</p>
                  `}
                  <div class="mt-auto pt-4 border-t flex items-center justify-between">
                    <div class="flex gap-1">${tool.tags.map(t => `<span class="text-[9px] font-bold bg-slate-100 text-akane-teal px-1.5 py-0.5 rounded border border-akane-teal/10 uppercase">${t}</span>`).join('')}</div>
                    ${state.isEditing ? `<button onclick="window.hub.deleteTool('${activeCat.id}', '${tool.id}')" class="text-red-400 p-1 hover:bg-red-50 rounded"><i data-lucide="trash-2" class="w-4 h-4"></i></button>` : `<a href="${tool.url}" target="_blank" class="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center hover:bg-akane-limeOriginal hover:text-akane-darker hover:scale-110 transition-all shadow-sm"><i data-lucide="external-link" class="w-4 h-4"></i></a>`}
                  </div>
                </div>
              </div>
            `).join('')}
            ${state.isEditing ? `<button onclick="window.hub.addTool('${activeCat.id}')" class="glass-card rounded-2xl p-6 border-dashed border-2 border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-akane-teal hover:text-akane-teal transition-all min-h-[200px]"><i data-lucide="plus" class="w-10 h-10 mb-2"></i><span class="text-sm font-bold">Ajouter Outil</span></button>` : ''}
          </div>
        `}
      </section>
    </main>

    <!-- Modal Settings -->
    ${state.isSettingsOpen ? `
      <div class="fixed inset-0 z-[100] flex items-center justify-center bg-akane-dark/40 backdrop-blur-sm p-4">
        <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
          <button onclick="window.hub.toggleSettings(false)" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
          <div class="p-6 bg-slate-50 border-b"><h3 class="text-xl font-bold text-akane-dark flex items-center gap-2"><i data-lucide="settings" class="text-akane-teal w-5 h-5"></i>Publication</h3></div>
          <div class="p-6 space-y-4">
            <div class="bg-akane-teal/5 p-4 rounded-xl border border-akane-teal/10">
              <h4 class="text-sm font-bold text-akane-dark mb-2">Publier les changements</h4>
              <p class="text-xs text-slate-500 mb-4">Téléchargez le fichier de configuration et remplacez celui sur l'hébergement.</p>
              <button onclick="window.hub.exportData()" class="w-full bg-akane-limeOriginal text-akane-darker py-2 rounded-lg font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"><i data-lucide="download" class="w-4 h-4"></i> Télécharger data.json</button>
            </div>
            <div class="p-4 border border-dashed rounded-xl">
              <h4 class="text-sm font-bold text-slate-500 mb-2">Importer / Restaurer</h4>
              <input type="file" id="import-file" class="hidden" accept=".json" onchange="window.hub.handleImport(event)" />
              <button onclick="window.hub.triggerImport()" class="w-full text-slate-400 text-xs font-bold py-2 border rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2"><i data-lucide="upload" class="w-3.5 h-3.5"></i> Choisir un fichier</button>
            </div>
          </div>
        </div>
      </div>
    ` : ''}

    <footer class="bg-white/50 border-t py-8 text-center text-[10px] text-slate-400 uppercase tracking-widest">
      <div class="max-w-7xl mx-auto px-4">
        <p>© ${new Date().getFullYear()} ${state.data.config.legal.companyName} — 6 Place de la Madeleine, Paris</p>
      </div>
    </footer>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// --- BOOTSTRAP ---
document.addEventListener('DOMContentLoaded', init);
init(); // Secondary call just in case DOMContentLoaded already fired
