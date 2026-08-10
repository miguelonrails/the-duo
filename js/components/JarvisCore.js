export function createJarvisCore(userName, userStatus = "ONLINE") {
  const container = document.createElement('div');
  container.className = "relative flex flex-col items-center justify-center my-8 select-none";

  container.innerHTML = `
    <!-- JARVIS Core SVG Animation Wrapper -->
    <div class="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center cursor-pointer group">
      
      <!-- Outer Orbital Ring 1 -->
      <svg class="absolute inset-0 w-full h-full animate-spin-slow opacity-60" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="92" fill="none" stroke="#38bdf8" stroke-width="0.75" stroke-dasharray="4 8" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="#60a5fa" stroke-width="0.5" stroke-dasharray="20 40 10 30" />
      </svg>

      <!-- Counter Rotating Ring 2 -->
      <svg class="absolute inset-0 w-full h-full animate-spin-counter opacity-70" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="76" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="60 20 40 30" />
        <circle cx="100" cy="100" r="68" fill="none" stroke="#34d399" stroke-width="0.5" stroke-dasharray="5 15" />
      </svg>

      <!-- Inner High-Velocity Pulse Ring -->
      <svg class="absolute inset-0 w-full h-full animate-spin-slow opacity-90" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="56" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="15 5 45 5" />
      </svg>

      <!-- Ambient Glowing Backdrop -->
      <div class="w-36 h-36 rounded-full bg-cyan-500/10 blur-xl animate-pulse-glow absolute"></div>

      <!-- Core Glowing Orb Reactor -->
      <div class="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-700 p-1 shadow-[0_0_50px_rgba(56,189,248,0.6)] flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
        <div class="w-full h-full rounded-full bg-[#05070a] flex flex-col items-center justify-center p-2 border border-cyan-300/40 relative overflow-hidden">
          
          <!-- Inner Core Energy Wave -->
          <div class="absolute inset-0 bg-radial from-cyan-400/20 to-transparent animate-pulse"></div>
          
          <!-- Core Identity Text -->
          <span class="font-header font-black text-xs tracking-widest text-cyan-300 z-10">JARVIS</span>
          <span class="font-tech text-[8px] tracking-widest text-white/80 z-10 mt-0.5">CORE</span>
          
          <div class="mt-1 flex items-center gap-1 z-10">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span class="font-tech text-[7px] text-emerald-400 tracking-wider">${userStatus}</span>
          </div>

        </div>
      </div>

      <!-- Corner HUD Markers -->
      <div class="absolute top-2 left-2 font-tech text-[9px] text-cyan-400/60">SYS_V1.0</div>
      <div class="absolute top-2 right-2 font-tech text-[9px] text-cyan-400/60">TELEMETRY_ON</div>
      <div class="absolute bottom-2 left-2 font-tech text-[9px] text-cyan-400/60">52.4 FPS</div>
      <div class="absolute bottom-2 right-2 font-tech text-[9px] text-cyan-400/60">SYNC: 100%</div>
    </div>

    <!-- Status Greeting Header -->
    <div class="mt-4 text-center">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 mb-2">
        <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
        <span class="font-tech text-xs tracking-widest text-cyan-300 uppercase">SYSTEM ONLINE</span>
      </div>
      <h2 class="font-header text-2xl md:text-3xl font-bold text-white tracking-tight">
        WELCOME BACK, <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-200">${userName}</span>
      </h2>
      <p class="font-tech text-xs text-gray-400 mt-1">HQ Command Telemetry Initialized</p>
    </div>
  `;

  return container;
}
