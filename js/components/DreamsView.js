import { soundFx } from '../audio.js';

export function createDreamsView(userData, sharedData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  const renderContent = () => {
    container.innerHTML = `
      <!-- Header -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-tech text-xs tracking-widest text-cyan-400">VISION BOARD</span>
            <span class="tech-badge">PREMIUM DREAMS</span>
          </div>
          <h1 class="font-header text-3xl font-bold text-white mt-1">THE LIFE WE ARE BUILDING</h1>
        </div>

        <button id="add-dream-btn" class="glass-button glass-button-primary">
          <span>+ ADD VISION CARD</span>
        </button>
      </div>

      <!-- Vision Board Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${sharedData.sharedDreams.map(dream => `
          <div class="glass-panel overflow-hidden group hover:border-cyan-400/80 transition-all flex flex-col justify-between cursor-pointer">
            <div class="relative h-64 overflow-hidden">
              <img src="${dream.image}" alt="${dream.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#090d14] via-[#090d14]/40 to-transparent"></div>
              
              <div class="absolute top-3 left-3">
                <span class="tech-badge bg-black/60 backdrop-blur-md border-cyan-400/40">${dream.category}</span>
              </div>

              <div class="absolute bottom-4 left-4 right-4">
                <h3 class="font-header text-xl font-bold text-white tracking-wide group-hover:text-cyan-300 transition-colors">${dream.title}</h3>
              </div>
            </div>

            <div class="p-5">
              <p class="font-sans text-xs text-gray-300 italic leading-relaxed">"${dream.quote}"</p>
              <div class="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-[10px] font-tech text-cyan-400">
                <span>SHARED FREEDOM VISION</span>
                <span>DUO TARGET</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Add Dream Handler
    container.querySelector('#add-dream-btn').addEventListener('click', () => {
      const title = prompt("Vision Card Title (e.g. OWN RETREAT VILLA):", "OWN TROPICAL HQ VILLA");
      if (!title) return;
      const quote = prompt("Vision Quote:", "Building a private sanctuary in Japan.");
      if (!quote) return;

      sharedData.sharedDreams.push({
        id: 'sd_' + Date.now(),
        title,
        category: 'FREEDOM',
        image: './assets/remote_work.jpg',
        quote
      });
      soundFx.playSuccess();
      renderContent();
    });
  };

  renderContent();
  return container;
}
