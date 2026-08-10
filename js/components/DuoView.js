import { soundFx } from '../audio.js';

export function createDuoView(allData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-8 animate-fade-in";

  const miguel = allData.users.miguel;
  const gabriel = allData.users.gabriel;
  const shared = allData.shared;

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-tech text-xs tracking-widest text-cyan-400">PARTNERSHIP & SYNERGY</span>
          <span class="tech-badge">BROTHERHOOD HQ</span>
        </div>
        <h1 class="font-header text-3xl font-bold text-white mt-1">THE DUO — MIGUEL & GABRIEL</h1>
      </div>

      <div class="flex items-center gap-4">
        <div class="text-right font-tech text-xs">
          <span class="text-gray-400">SYNERGY SCORE:</span>
          <strong class="text-emerald-400 text-sm block">${shared.synergyScore}% ALIGNED</strong>
        </div>
        <div class="w-12 h-12 rounded-full border-2 border-emerald-400 flex items-center justify-center font-header font-bold text-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.4)]">
          98%
        </div>
      </div>
    </div>

    <!-- SIDE BY SIDE PROFILE CARDS WITH SYNERGY THREAD -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
      
      <!-- Connecting Energy Thread Line (Desktop) -->
      <div class="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center">
        <div class="w-16 h-16 rounded-full bg-[#05070a] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_#38bdf8]">
          <span class="font-header font-bold text-cyan-300 text-sm">DUO</span>
        </div>
      </div>

      <!-- MIGUEL PROFILE CARD -->
      <div class="glass-panel p-6 border-cyan-500/30 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-4 mb-4">
            <div class="w-16 h-16 rounded-full border-2 border-cyan-400 overflow-hidden p-0.5 bg-slate-950">
              <img src="${miguel.avatar}" alt="${miguel.name}" class="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 class="font-header font-bold text-xl text-white">${miguel.name}</h3>
              <p class="font-tech text-xs text-cyan-400">${miguel.role} • 17 Y/O</p>
            </div>
          </div>

          <p class="font-sans text-xs text-gray-300 italic mb-4">"${miguel.motto}"</p>

          <div class="space-y-2 text-xs font-tech pt-4 border-t border-slate-800">
            <div><span class="text-gray-500">CURRENT FOCUS:</span> <strong class="text-white block mt-0.5">${miguel.focus}</strong></div>
            <div><span class="text-gray-500">CAPITAL RESERVE:</span> <strong class="text-emerald-400 block mt-0.5">R$ ${miguel.finances.balance.toLocaleString('pt-BR')}</strong></div>
          </div>
        </div>
      </div>

      <!-- GABRIEL PROFILE CARD -->
      <div class="glass-panel p-6 border-sky-500/30 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-4 mb-4">
            <div class="w-16 h-16 rounded-full border-2 border-sky-400 overflow-hidden p-0.5 bg-slate-950">
              <img src="${gabriel.avatar}" alt="${gabriel.name}" class="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h3 class="font-header font-bold text-xl text-white">${gabriel.name}</h3>
              <p class="font-tech text-xs text-sky-400">${gabriel.role} • 16 Y/O</p>
            </div>
          </div>

          <p class="font-sans text-xs text-gray-300 italic mb-4">"${gabriel.motto}"</p>

          <div class="space-y-2 text-xs font-tech pt-4 border-t border-slate-800">
            <div><span class="text-gray-500">CURRENT FOCUS:</span> <strong class="text-white block mt-0.5">${gabriel.focus}</strong></div>
            <div><span class="text-gray-500">CAPITAL RESERVE:</span> <strong class="text-emerald-400 block mt-0.5">R$ ${gabriel.finances.balance.toLocaleString('pt-BR')}</strong></div>
          </div>
        </div>
      </div>

    </div>

    <!-- SHARED VENTURES & BROTHERHOOD MISSIONS -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Shared Ventures -->
      <div class="glass-panel p-6">
        <h3 class="font-header font-bold text-lg text-white mb-4">SHARED SAAS VENTURES</h3>
        <div class="space-y-4">
          ${shared.sharedProjects.map(sp => `
            <div class="bg-slate-950/70 p-4 rounded-xl border border-slate-800">
              <div class="flex items-center justify-between mb-1">
                <h4 class="font-header font-bold text-sm text-cyan-300">${sp.name}</h4>
                <span class="tech-badge text-[9px]">${sp.status}</span>
              </div>
              <p class="font-sans text-xs text-gray-300 mb-2">${sp.desc}</p>
              <div class="font-tech text-[10px] text-emerald-400">Target: ${sp.potential}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Shared Missions -->
      <div class="glass-panel p-6">
        <h3 class="font-header font-bold text-lg text-white mb-4">BROTHERHOOD ROADMAP</h3>
        <div class="space-y-4">
          ${shared.sharedMissions.map(sm => `
            <div>
              <div class="flex justify-between text-xs font-tech mb-1">
                <span class="text-white">${sm.title}</span>
                <span class="text-cyan-300 font-bold">${sm.progress}%</span>
              </div>
              <div class="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div class="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full" style="width: ${sm.progress}%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;

  return container;
}
