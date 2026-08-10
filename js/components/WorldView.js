import { soundFx } from '../audio.js';

export function createWorldView(userData, sharedData) {
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  const allDestinations = [
    ...userData.destinations,
    { id: "shared_jp", country: "Japan", city: "Tokyo", purpose: "DUO HQ RETREAT", cost: "R$ 30,000", priority: "MAXIMUM", status: "SHARED DREAM", notes: "First joint work-retreat exploring Akihabara and high-speed rail." }
  ];

  // Signature Flight Animation overlay
  const flightOverlay = document.createElement('div');
  flightOverlay.className = "flight-overlay transition-opacity duration-700 opacity-100";
  flightOverlay.innerHTML = `
    <div class="relative flex flex-col items-center">
      <!-- Animated Route Vector -->
      <svg class="w-64 h-24 overflow-visible mb-4" viewBox="0 0 250 100">
        <path d="M 10 80 Q 125 10 240 80" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="8 4" class="animate-pulse" />
        <circle cx="10" cy="80" r="4" fill="#38bdf8" />
        <circle cx="240" cy="80" r="4" fill="#34d399" />
      </svg>
      <!-- Aircraft Silhouette -->
      <div class="font-tech text-3xl text-cyan-400 animate-bounce">✈</div>
      <div class="font-tech text-xs tracking-[0.3em] text-cyan-300 mt-2">INITIALIZING FLIGHT VECTOR MAP...</div>
    </div>
  `;

  document.body.appendChild(flightOverlay);
  soundFx.playScan();

  setTimeout(() => {
    flightOverlay.style.opacity = '0';
    setTimeout(() => flightOverlay.remove(), 700);
  }, 1000);

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-tech text-xs tracking-widest text-cyan-400">GLOBAL DESTINATIONS</span>
          <span class="tech-badge">FREEDOM VECTOR</span>
        </div>
        <h1 class="font-header text-3xl font-bold text-white mt-1">THE WORLD IS OUR BACKYARD</h1>
      </div>

      <div class="flex items-center gap-2 font-tech text-xs text-gray-400">
        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
        <span>${allDestinations.length} COUNTRIES TARGETED</span>
      </div>
    </div>

    <!-- Interactive World Map SVG Showcase -->
    <div class="glass-panel p-6 relative min-h-[320px] flex flex-col justify-between overflow-hidden">
      
      <!-- Background Map SVG Grid -->
      <div class="absolute inset-0 opacity-20 pointer-events-none">
        <svg class="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="none">
          <path d="M150,150 Q300,100 450,150 T750,150 T900,200" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="5 5" />
          <path d="M200,300 Q500,250 800,300" fill="none" stroke="#34d399" stroke-width="1" stroke-dasharray="10 10" />
        </svg>
      </div>

      <div class="relative z-10 flex items-center justify-between">
        <span class="font-tech text-xs text-cyan-300 tracking-widest">TACTICAL WORLD MAP — CLICK NODE TO INSPECT</span>
        <span class="tech-badge">GLOBAL SATELLITE FEED</span>
      </div>

      <!-- Map Destination Pins Grid -->
      <div class="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 my-8" id="destinations-grid">
        ${allDestinations.map(d => `
          <div data-id="${d.id}" class="glass-panel p-4 cursor-pointer group hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)] transition-all">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xl">🌐</span>
              <span class="tech-badge text-[9px]">${d.priority}</span>
            </div>
            <h3 class="font-header text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">${d.country}</h3>
            <p class="font-sans text-xs text-gray-400">${d.city}</p>
            <div class="mt-3 pt-2 border-t border-slate-800 flex justify-between items-center text-[10px] font-tech text-cyan-400">
              <span>${d.purpose}</span>
              <span>${d.cost}</span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="relative z-10 font-tech text-xs text-gray-500 flex justify-between">
        <span>LAT: 35.6762° N (TOKYO) • 52.5200° N (BERLIN)</span>
        <span>STATUS: FREEDOM READY</span>
      </div>
    </div>

    <!-- Country Details Panel Modal Holder -->
    <div id="country-detail-holder"></div>
  `;

  // Attach Pin Click Handlers
  container.querySelectorAll('#destinations-grid div[data-id]').forEach(pin => {
    pin.addEventListener('click', () => {
      soundFx.playClick();
      const destId = pin.getAttribute('data-id');
      const dest = allDestinations.find(item => item.id === destId);
      if (dest) showCountryDetail(dest);
    });
  });

  const showCountryDetail = (dest) => {
    const detailHolder = container.querySelector('#country-detail-holder');
    detailHolder.innerHTML = `
      <div class="glass-panel p-6 border-cyan-400/80 animate-fade-in relative mt-4">
        <button id="close-detail" class="absolute top-4 right-4 font-tech text-xs text-gray-400 hover:text-white">✕ CLOSE</button>
        
        <div class="flex items-center gap-3 mb-2">
          <span class="tech-badge">${dest.status}</span>
          <span class="font-tech text-xs text-cyan-400">PURPOSE: ${dest.purpose}</span>
        </div>
        
        <h2 class="font-header text-2xl font-bold text-white mb-1">${dest.country} — <span class="text-cyan-300">${dest.city}</span></h2>
        <p class="font-sans text-sm text-gray-300 mb-4">${dest.notes}</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs font-tech">
          <div><span class="text-gray-500">ESTIMATED CAPITAL:</span> <strong class="text-emerald-400 block mt-1">${dest.cost}</strong></div>
          <div><span class="text-gray-500">PRIORITY VECTOR:</span> <strong class="text-cyan-300 block mt-1">${dest.priority}</strong></div>
          <div><span class="text-gray-500">TARGET ASSIGNEE:</span> <strong class="text-white block mt-1">${userData.titleName}</strong></div>
        </div>
      </div>
    `;

    detailHolder.querySelector('#close-detail').addEventListener('click', () => {
      detailHolder.innerHTML = '';
    });
  };

  return container;
}
