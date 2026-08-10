import { soundFx } from '../audio.js';

export function createKnowledgeView(userData, sharedData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-8 animate-fade-in";

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-tech text-xs tracking-widest text-cyan-400">KNOWLEDGE & SKILL GRAPH</span>
          <span class="tech-badge">NEURAL ARCHITECTURE</span>
        </div>
        <h1 class="font-header text-3xl font-bold text-white mt-1">SKILL TREE & DIGITAL LIBRARY</h1>
      </div>

      <div class="font-tech text-xs text-gray-400">
        <span>LIBRARY TITLES:</span> <strong class="text-cyan-300">${userData.books.length} BOOKS</strong>
      </div>
    </div>

    <!-- SKILL TREE INTERACTIVE NODE GRAPH -->
    <div class="glass-panel p-6 relative overflow-hidden">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h3 class="font-header text-xl font-bold text-white">INTERACTIVE SKILL TREE</h3>
          <p class="font-tech text-xs text-gray-400">Mastery nodes and continuous learning progression</p>
        </div>
        <span class="tech-badge">SYSTEM ARCHITECTURE</span>
      </div>

      <!-- Connected Node Graph -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        ${userData.skills.map(cat => `
          <div class="glass-panel p-5 border-cyan-500/20 bg-slate-950/60">
            <div class="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
              <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
              <h4 class="font-header font-bold text-sm text-cyan-300 tracking-wider">${cat.category}</h4>
            </div>

            <div class="space-y-4">
              ${cat.items.map(item => `
                <div>
                  <div class="flex justify-between text-xs font-tech mb-1">
                    <span class="text-white">${item.name}</span>
                    <span class="text-cyan-400 font-bold">${item.level}%</span>
                  </div>
                  <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div class="bg-gradient-to-r from-cyan-500 to-sky-300 h-full rounded-full" style="width: ${item.level}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- DIGITAL LIBRARY BOOKS SHOWCASE -->
    <div>
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-header text-xl font-bold text-white">PERSONAL DIGITAL LIBRARY</h3>
        <span class="tech-badge">CURATED READINGS</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        ${userData.books.map(book => `
          <div class="glass-panel p-5 flex flex-col justify-between group hover:border-cyan-400 hover:-translate-y-1 transition-all cursor-pointer">
            <div>
              <!-- Book 3D-styled Visual Cover -->
              <div class="w-full h-44 rounded-lg bg-gradient-to-br ${book.coverColor} p-4 flex flex-col justify-between shadow-[0_10px_20px_rgba(0,0,0,0.4)] border border-white/10 mb-4 group-hover:scale-105 transition-transform duration-300">
                <span class="font-tech text-[9px] text-cyan-200 tracking-widest uppercase">${book.status}</span>
                <div>
                  <h4 class="font-serif font-bold text-white text-base leading-snug">${book.title}</h4>
                  <p class="font-sans text-[11px] text-gray-300 mt-1">${book.author}</p>
                </div>
              </div>

              <div class="flex items-center justify-between font-tech text-xs">
                <span class="text-gray-400">RATING</span>
                <span class="text-amber-400 font-bold">★ ${book.rating}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return container;
}
