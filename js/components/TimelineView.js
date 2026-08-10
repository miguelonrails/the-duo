import { soundFx } from '../audio.js';

export function createTimelineView(userData, sharedData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-5xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  const renderContent = () => {
    container.innerHTML = `
      <!-- Header -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-tech text-xs tracking-widest text-cyan-400">CHRONOLOGICAL EVOLUTION</span>
            <span class="tech-badge">TIMELINE LOG</span>
          </div>
          <h1 class="font-header text-3xl font-bold text-white mt-1">FROM HERE — THE CHRONICLE</h1>
        </div>

        <button id="add-timeline-btn" class="glass-button glass-button-primary">
          <span>+ LOG MILESTONE</span>
        </button>
      </div>

      <!-- Vertical Timeline Track -->
      <div class="relative pl-6 border-l-2 border-cyan-500/30 space-y-8 my-6">
        ${userData.timeline.map((item, idx) => `
          <div class="relative group">
            <!-- Timeline Node Marker -->
            <div class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_#38bdf8] transition-all"></div>

            <div class="glass-panel p-6 hover:border-cyan-400/60 transition-all">
              <div class="flex items-center justify-between mb-2">
                <span class="font-tech text-sm text-cyan-400 font-bold tracking-widest">${item.year}</span>
                <span class="tech-badge">MILESTONE ${idx + 1}</span>
              </div>
              <h3 class="font-header text-xl font-bold text-white mb-2">${item.title}</h3>
              <p class="font-sans text-xs text-gray-300 leading-relaxed">${item.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Add Milestone Handler
    container.querySelector('#add-timeline-btn').addEventListener('click', () => {
      const year = prompt("Enter Year (e.g. 2027):", "2027");
      if (!year) return;
      const title = prompt("Milestone Title:", "First Major International SaaS Revenue");
      if (!title) return;
      const desc = prompt("Description:", "Scaled operations and reached key milestone.");
      if (!desc) return;

      userData.timeline.push({ year, title, desc });
      soundFx.playSuccess();
      renderContent();
    });
  };

  renderContent();
  return container;
}
