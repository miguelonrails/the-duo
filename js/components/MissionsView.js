import { soundFx } from '../audio.js';

export function createMissionsView(userData, sharedData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  let selectedCategory = 'ALL'; // 'ALL' | 'TODAY' | 'THIS MONTH' | 'THIS YEAR' | 'LIFE'

  const allMissions = [
    ...userData.missions,
    ...sharedData.sharedMissions.map(sm => ({
      id: sm.id,
      title: sm.title,
      category: 'THIS YEAR',
      priority: sm.priority,
      progress: sm.progress,
      assignee: 'Both (Shared)'
    }))
  ];

  const renderContent = () => {
    const filteredMissions = selectedCategory === 'ALL'
      ? allMissions
      : allMissions.filter(m => m.category === selectedCategory);

    container.innerHTML = `
      <!-- Header -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-tech text-xs tracking-widest text-cyan-400">OBJECTIVES & GOALS</span>
            <span class="tech-badge">EXECUTION MATRIX</span>
          </div>
          <h1 class="font-header text-3xl font-bold text-white mt-1">MISSION COMMAND</h1>
        </div>

        <div class="font-tech text-xs text-gray-400 flex items-center gap-2">
          <span>COMPLETED:</span>
          <strong class="text-cyan-300">${allMissions.filter(m => m.progress === 100).length} / ${allMissions.length}</strong>
        </div>
      </div>

      <!-- Time Frame Category Filters -->
      <div class="flex flex-wrap gap-2">
        ${['ALL', 'TODAY', 'THIS MONTH', 'THIS YEAR', 'LIFE'].map(cat => `
          <button data-cat="${cat}" class="px-4 py-2 rounded-lg font-tech text-xs tracking-wider transition-all ${selectedCategory === cat ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50' : 'text-gray-400 hover:text-gray-200'}">
            ${cat}
          </button>
        `).join('')}
      </div>

      <!-- Missions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${filteredMissions.map(m => `
          <div class="glass-panel p-5 flex flex-col justify-between relative group hover:border-cyan-400/50 transition-all">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="tech-badge ${m.priority === 'URGENT' ? 'bg-rose-950/80 border-rose-400 text-rose-300' : ''}">
                  ${m.priority}
                </span>
                <span class="font-tech text-[10px] text-gray-500">${m.category || 'TIMELINE'}</span>
              </div>

              <h3 class="font-header text-lg font-bold text-white mb-2 ${m.progress === 100 ? 'line-through text-gray-500' : ''}">${m.title}</h3>
              <p class="font-tech text-xs text-gray-400 mb-4">Assigned to: <strong class="text-cyan-300">${m.assignee}</strong></p>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs font-tech text-gray-400 mb-1.5">
                <span>PROGRESS</span>
                <span class="text-cyan-300 font-bold">${m.progress}%</span>
              </div>
              <div class="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div class="bg-gradient-to-r from-cyan-500 to-sky-400 h-full rounded-full transition-all duration-700" style="width: ${m.progress}%"></div>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-800 flex justify-end">
                <button data-complete="${m.id}" class="glass-button text-[11px] py-1 px-3">
                  ${m.progress === 100 ? '✓ COMPLETED' : 'MARK 100% COMPLETE'}
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Category Button Handlers
    container.querySelectorAll('button[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCategory = btn.getAttribute('data-cat');
        soundFx.playClick();
        renderContent();
      });
    });

    // Complete Mission Toggle
    container.querySelectorAll('button[data-complete]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-complete');
        const target = allMissions.find(item => item.id === id);
        if (target) {
          target.progress = target.progress === 100 ? 50 : 100;
          soundFx.playSuccess();
          renderContent();
        }
      });
    });
  };

  renderContent();
  return container;
}
