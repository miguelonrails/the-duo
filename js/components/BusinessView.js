import { soundFx } from '../audio.js';

export function createBusinessView(userData, sharedData, onDataChange) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  let activeTab = 'ACTIVE'; // 'ACTIVE' | 'SHARED' | 'ALL'

  const allProjects = [
    ...userData.projects,
    ...sharedData.sharedProjects
  ];

  const renderContent = () => {
    const filteredProjects = allProjects.filter(p => {
      if (activeTab === 'SHARED') return p.owner === 'Shared';
      if (activeTab === 'ACTIVE') return p.status !== 'PAUSED';
      return true;
    });

    container.innerHTML = `
      <!-- Header -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-tech text-xs tracking-widest text-cyan-400">BUSINESS LAB</span>
            <span class="tech-badge">SAAS FOUNDRY</span>
          </div>
          <h1 class="font-header text-3xl font-bold text-white mt-1">VENTURES & SAAS EXPERIMENTS</h1>
        </div>

        <button id="new-idea-btn" class="glass-button glass-button-primary">
          <span>+ NEW IDEA</span>
        </button>
      </div>

      <!-- Filter Tabs -->
      <div class="flex gap-2">
        <button id="tab-active" class="px-4 py-2 rounded-lg font-tech text-xs tracking-wider transition-all ${activeTab === 'ACTIVE' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50' : 'text-gray-400 hover:text-gray-200'}">ACTIVE EXPERIMENTS (${userData.projects.length})</button>
        <button id="tab-shared" class="px-4 py-2 rounded-lg font-tech text-xs tracking-wider transition-all ${activeTab === 'SHARED' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50' : 'text-gray-400 hover:text-gray-200'}">SHARED VENTURES (${sharedData.sharedProjects.length})</button>
        <button id="tab-all" class="px-4 py-2 rounded-lg font-tech text-xs tracking-wider transition-all ${activeTab === 'ALL' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50' : 'text-gray-400 hover:text-gray-200'}">IDEAS VAULT</button>
      </div>

      <!-- Project Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${filteredProjects.map(p => `
          <div class="glass-panel p-6 flex flex-col justify-between relative group hover:border-cyan-400/60 transition-all">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="tech-badge ${p.status === 'LAUNCHED' ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.3)]' : ''}">
                  ${p.status}
                </span>
                <span class="font-tech text-xs text-cyan-400">Owner: ${p.owner}</span>
              </div>

              <h3 class="font-header text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">${p.name}</h3>
              <p class="font-sans text-xs text-gray-300 mb-4 line-clamp-2">${p.desc}</p>

              <div class="bg-slate-950/70 p-3 rounded-lg border border-slate-800 space-y-2 text-xs font-sans mb-4">
                <div><strong class="text-gray-400">Problem:</strong> <span class="text-gray-300">${p.problem}</span></div>
                <div><strong class="text-gray-400">Solution:</strong> <span class="text-gray-300">${p.solution}</span></div>
                <div><strong class="text-gray-400">Market Potential:</strong> <span class="text-emerald-400 font-tech font-bold">${p.potential}</span></div>
              </div>
            </div>

            <div>
              <div class="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span class="font-tech text-[10px] text-gray-500">Next Step: ${p.nextStep}</span>
                ${p.status !== 'LAUNCHED' ? `
                  <button data-launch="${p.id}" class="text-[11px] font-tech text-emerald-400 hover:text-emerald-300 hover:underline">
                    🚀 MARK LAUNCHED
                  </button>
                ` : `
                  <span class="font-tech text-[11px] text-emerald-400">SYSTEM LIVE ✓</span>
                `}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Event Handlers
    container.querySelector('#tab-active').addEventListener('click', () => { activeTab = 'ACTIVE'; renderContent(); });
    container.querySelector('#tab-shared').addEventListener('click', () => { activeTab = 'SHARED'; renderContent(); });
    container.querySelector('#tab-all').addEventListener('click', () => { activeTab = 'ALL'; renderContent(); });

    // New Idea Modal Trigger
    container.querySelector('#new-idea-btn').addEventListener('click', () => openNewIdeaModal());

    // Launch Upgrade Trigger
    container.querySelectorAll('button[data-launch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const projId = btn.getAttribute('data-launch');
        const proj = allProjects.find(item => item.id === projId);
        if (proj) {
          proj.status = 'LAUNCHED';
          soundFx.playSuccess();
          if (window.confetti) {
            window.confetti({ particleCount: 60, spread: 60, colors: ['#34d399', '#38bdf8'] });
          }
          renderContent();
        }
      });
    });
  };

  const openNewIdeaModal = () => {
    const modal = document.createElement('div');
    modal.className = "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in";
    modal.innerHTML = `
      <div class="glass-panel p-6 max-w-lg w-full relative">
        <h3 class="font-header text-xl font-bold text-white mb-4">REGISTER NEW SAAS / BUSINESS IDEA</h3>
        <form id="idea-form" class="space-y-3 text-xs font-tech">
          <div>
            <label class="text-gray-400 block mb-1">PROJECT NAME</label>
            <input type="text" id="name" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none" placeholder="e.g. HyperSync AI" />
          </div>
          <div>
            <label class="text-gray-400 block mb-1">SHORT DESCRIPTION</label>
            <input type="text" id="desc" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none" placeholder="Describe the core concept..." />
          </div>
          <div>
            <label class="text-gray-400 block mb-1">PROBLEM</label>
            <input type="text" id="problem" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none" placeholder="What pain point does it solve?" />
          </div>
          <div>
            <label class="text-gray-400 block mb-1">SOLUTION</label>
            <input type="text" id="solution" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none" placeholder="How does your tech fix it?" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-gray-400 block mb-1">REVENUE POTENTIAL</label>
              <input type="text" id="potential" required class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none" placeholder="e.g. R$ 10k/mo" />
            </div>
            <div>
              <label class="text-gray-400 block mb-1">INITIAL STATUS</label>
              <select id="status" class="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-400 outline-none">
                <option value="IDEA">IDEA</option>
                <option value="RESEARCH">RESEARCH</option>
                <option value="BUILDING">BUILDING</option>
              </select>
            </div>
          </div>

          <div class="flex gap-3 pt-4">
            <button type="button" id="close-modal" class="w-1/2 py-2.5 rounded-lg border border-slate-700 text-gray-400 hover:text-white">CANCEL</button>
            <button type="submit" class="w-1/2 py-2.5 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-400">ADD TO LAB</button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('#close-modal').addEventListener('click', () => modal.remove());
    modal.querySelector('#idea-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newProj = {
        id: 'user_' + Date.now(),
        name: modal.querySelector('#name').value,
        desc: modal.querySelector('#desc').value,
        problem: modal.querySelector('#problem').value,
        solution: modal.querySelector('#solution').value,
        market: "Target Audience",
        potential: modal.querySelector('#potential').value,
        status: modal.querySelector('#status').value,
        owner: userData.titleName,
        nextStep: "Initial research and validation."
      };
      userData.projects.unshift(newProj);
      soundFx.playSuccess();
      modal.remove();
      renderContent();
    });
  };

  renderContent();
  return container;
}
