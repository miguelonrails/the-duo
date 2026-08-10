import { soundFx } from '../audio.js';

export function createLoginScreen(onSelectUser) {
  const container = document.createElement('div');
  container.className = "fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070a] hud-grid-bg transition-opacity duration-700";

  container.innerHTML = `
    <!-- Background Ambient Light -->
    <div class="ambient-glow"></div>
    
    <!-- Central Energy Core -->
    <div class="relative flex items-center justify-center mb-10 cursor-pointer group">
      <div class="w-32 h-32 rounded-full border border-sky-500/20 animate-spin-slow absolute"></div>
      <div class="w-24 h-24 rounded-full border border-cyan-400/40 animate-spin-counter absolute"></div>
      <div class="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500/20 to-cyan-300/40 blur-md animate-pulse"></div>
      <div class="w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_25px_#38bdf8] flex items-center justify-center">
        <div class="w-3 h-3 rounded-full bg-white animate-ping"></div>
      </div>
    </div>

    <!-- Header Titles -->
    <div class="text-center z-10 mb-12">
      <div class="flex items-center justify-center gap-2 mb-2">
        <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
        <span class="font-tech text-xs tracking-[0.3em] text-cyan-400 uppercase">PRIVATE SYSTEM AUTHORIZATION</span>
      </div>
      <h1 class="font-header text-3xl md:text-5xl font-bold tracking-tight text-white mb-2">
        JARVIS <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">COMMAND CENTER</span>
      </h1>
      <p class="font-sans text-sm text-gray-400 font-light">Select identity to authenticate system access</p>
    </div>

    <!-- Dual User Selection Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 z-10 max-w-2xl w-full px-6">
      
      <!-- MIGUEL CARD -->
      <div id="card-miguel" class="glass-panel p-6 flex flex-col items-center text-center cursor-pointer group transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] hover:-translate-y-1">
        <div class="relative mb-4">
          <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-cyan-500/30 group-hover:border-cyan-400 transition-colors p-1 bg-slate-950">
            <img src="./assets/miguel.jpg" alt="Miguel Adriel" class="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500" />
          </div>
          <span class="absolute bottom-0 right-0 bg-cyan-950 border border-cyan-400 text-cyan-300 text-[10px] font-tech px-2 py-0.5 rounded-full">17 Y/O</span>
        </div>
        
        <h2 class="font-serif text-xl font-bold text-white group-hover:text-cyan-300 transition-colors tracking-wider">
          MIGUEL <span class="font-header font-light text-cyan-400">ADRIEL</span>
        </h2>
        <p class="font-tech text-xs text-gray-400 mt-1">SYSTEM ARCHITECT</p>
        
        <div class="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 transition-all">
          <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:animate-ping"></span>
          <span class="font-tech text-xs text-cyan-300 tracking-wider">AUTHENTICATE</span>
        </div>
      </div>

      <!-- GABRIEL CARD -->
      <div id="card-gabriel" class="glass-panel p-6 flex flex-col items-center text-center cursor-pointer group transition-all duration-300 hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] hover:-translate-y-1">
        <div class="relative mb-4">
          <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-sky-500/30 group-hover:border-sky-400 transition-colors p-1 bg-slate-950">
            <img src="./assets/gabriel.jpg" alt="Gabriel Ribeiro" class="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500" />
          </div>
          <span class="absolute bottom-0 right-0 bg-sky-950 border border-sky-400 text-sky-300 text-[10px] font-tech px-2 py-0.5 rounded-full">16 Y/O</span>
        </div>
        
        <h2 class="font-serif text-xl font-bold text-white group-hover:text-sky-300 transition-colors tracking-wider">
          GABRIEL <span class="font-header font-light text-sky-400">RIBEIRO</span>
        </h2>
        <p class="font-tech text-xs text-gray-400 mt-1">PRODUCT HACKER</p>
        
        <div class="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-sky-950/40 border border-sky-500/20 group-hover:bg-sky-500/20 group-hover:border-sky-400/50 transition-all">
          <span class="w-1.5 h-1.5 rounded-full bg-sky-400 group-hover:animate-ping"></span>
          <span class="font-tech text-xs text-sky-300 tracking-wider">AUTHENTICATE</span>
        </div>
      </div>

    </div>

    <!-- Scan Line Effect Container -->
    <div id="scanner-overlay" class="hidden absolute inset-0 bg-cyan-950/30 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div class="w-64 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse mb-4"></div>
      <p class="font-tech text-sm text-cyan-300 tracking-[0.3em] animate-bounce" id="scan-status-text">INITIALIZING BIOMETRIC SCAN...</p>
    </div>

    <!-- Footer Quote -->
    <div class="absolute bottom-6 font-tech text-xs text-gray-500 text-center px-4">
      "WE ARE JUST AT THE BEGINNING, BUT WE ARE BUILDING SOMETHING GREAT."
    </div>
  `;

  // Attach Event Listeners
  const miguelCard = container.querySelector('#card-miguel');
  const gabrielCard = container.querySelector('#card-gabriel');
  const scannerOverlay = container.querySelector('#scanner-overlay');
  const scanStatusText = container.querySelector('#scan-status-text');

  const triggerSelect = (userId) => {
    soundFx.playScan();
    scannerOverlay.classList.remove('hidden');
    scanStatusText.textContent = `AUTHENTICATING ${userId.toUpperCase()}...`;

    setTimeout(() => {
      soundFx.playBoot();
      container.style.opacity = '0';
      setTimeout(() => {
        container.remove();
        onSelectUser(userId);
      }, 700);
    }, 900);
  };

  miguelCard.addEventListener('click', () => triggerSelect('miguel'));
  gabrielCard.addEventListener('click', () => triggerSelect('gabriel'));

  return container;
}
