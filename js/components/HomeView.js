import { createJarvisCore } from './JarvisCore.js';

export function createHomeView(userData, sharedData, onNavigate) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col items-center animate-fade-in";

  // Render JARVIS Core Header
  const jarvisCore = createJarvisCore(userData.titleName, userData.status);
  container.appendChild(jarvisCore);

  // Stats Grid Section
  const statsGrid = document.createElement('div');
  statsGrid.className = "w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6";

  const totalSkills = userData.skills.reduce((acc, cat) => acc + cat.items.length, 0);

  const stats = [
    { label: "FINANCIAL", value: `R$ ${userData.finances.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, sub: "+18.4% this month", nav: "finances" },
    { label: "PROJECTS", value: `${userData.projects.length} ACTIVE`, sub: "SaaS & Dev Tools", nav: "business" },
    { label: "GOALS", value: `${userData.missions.length}`, sub: "Missions logged", nav: "missions" },
    { label: "COUNTRIES", value: `${userData.destinations.length}`, sub: "Travel targets", nav: "world" },
    { label: "SKILLS", value: `${totalSkills}`, sub: "Mastered nodes", nav: "knowledge" },
    { label: "BOOKS", value: `${userData.books.length}`, sub: "Library titles", nav: "knowledge" }
  ];

  statsGrid.innerHTML = stats.map(stat => `
    <div data-nav="${stat.nav}" class="glass-panel p-4 flex flex-col justify-between cursor-pointer group hover:border-cyan-400/60 hover:-translate-y-1 transition-all">
      <div class="flex items-center justify-between">
        <span class="font-tech text-[10px] tracking-widest text-cyan-400/80 uppercase">${stat.label}</span>
        <span class="w-1.5 h-1.5 rounded-full bg-cyan-400/50 group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_#38bdf8]"></span>
      </div>
      <div class="mt-3">
        <div class="font-header text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">${stat.value}</div>
        <div class="font-tech text-[10px] text-gray-500 mt-0.5">${stat.sub}</div>
      </div>
    </div>
  `).join('');

  statsGrid.querySelectorAll('div[data-nav]').forEach(card => {
    card.addEventListener('click', () => {
      onNavigate(card.getAttribute('data-nav'));
    });
  });

  container.appendChild(statsGrid);

  // Quick Command Center Tiles (Next Mission & Active Project Showcase)
  const quickPanel = document.createElement('div');
  quickPanel.className = "w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8";

  const urgentMission = userData.missions[0] || { title: "Deploy SaaS MVP", category: "TODAY" };
  const featuredProject = userData.projects[0] || { name: "NeuroPulse AI", status: "BUILDING" };

  quickPanel.innerHTML = `
    <!-- Active Focus Mission Card -->
    <div class="glass-panel p-6 relative overflow-hidden">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span class="font-tech text-xs tracking-wider text-cyan-300">PRIORITY MISSION</span>
        </div>
        <span class="tech-badge">${urgentMission.category}</span>
      </div>
      <h3 class="font-header text-xl font-bold text-white mb-2">${urgentMission.title}</h3>
      <p class="font-sans text-xs text-gray-400 mb-4">Assigned to <span class="text-cyan-300">${urgentMission.assignee}</span> • Progress ${urgentMission.progress}%</p>
      
      <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
        <div class="bg-gradient-to-r from-cyan-500 to-sky-400 h-full rounded-full transition-all duration-1000" style="width: ${urgentMission.progress}%"></div>
      </div>

      <button data-goto="missions" class="glass-button mt-6 text-xs w-full justify-center">
        VIEW ALL MISSIONS →
      </button>
    </div>

    <!-- Active Venture Card -->
    <div class="glass-panel p-6 relative overflow-hidden">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="font-tech text-xs tracking-wider text-emerald-300">FEATURED VENTURE</span>
        </div>
        <span class="tech-badge bg-emerald-950/60 border-emerald-500/40 text-emerald-300">${featuredProject.status}</span>
      </div>
      <h3 class="font-header text-xl font-bold text-white mb-1">${featuredProject.name}</h3>
      <p class="font-sans text-xs text-gray-400 mb-4 line-clamp-2">${featuredProject.desc}</p>
      
      <div class="flex items-center justify-between text-xs font-tech text-gray-400 border-t border-slate-800/80 pt-3">
        <span>Target: <strong class="text-white">${featuredProject.potential}</strong></span>
        <span>Owner: <strong class="text-cyan-300">${featuredProject.owner}</strong></span>
      </div>

      <button data-goto="business" class="glass-button mt-4 text-xs w-full justify-center">
        OPEN BUSINESS LAB →
      </button>
    </div>
  `;

  quickPanel.querySelectorAll('button[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => onNavigate(btn.getAttribute('data-goto')));
  });

  container.appendChild(quickPanel);

  return container;
}
