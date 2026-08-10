import { soundFx } from '../audio.js';

export function createNavigation(activeView, activeUser, onNavigate, onSwitchUser, currentMuted, onToggleMute) {
  const navItems = [
    { id: 'home', label: 'HOME', code: '01', icon: 'Cpu' },
    { id: 'finances', label: 'FINANCES', code: '02', icon: 'DollarSign' },
    { id: 'business', label: 'BUSINESS', code: '03', icon: 'Rocket' },
    { id: 'world', label: 'WORLD', code: '04', icon: 'Globe' },
    { id: 'missions', label: 'MISSIONS', code: '05', icon: 'Target' },
    { id: 'knowledge', label: 'KNOWLEDGE', code: '06', icon: 'BookOpen' },
    { id: 'timeline', label: 'TIMELINE', code: '07', icon: 'GitBranch' },
    { id: 'dreams', label: 'DREAMS', code: '08', icon: 'Compass' },
    { id: 'duo', label: 'THE DUO', code: '09', icon: 'Users' }
  ];

  const sidebar = document.createElement('aside');
  sidebar.className = "fixed left-0 top-0 bottom-0 z-40 w-64 bg-[#090d14]/90 backdrop-blur-xl border-r border-sky-500/15 hidden md:flex flex-col justify-between p-5";

  sidebar.innerHTML = `
    <!-- Top System Brand -->
    <div>
      <div class="flex items-center justify-between pb-5 border-b border-sky-500/15">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.3)]">
            <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          </div>
          <div>
            <h1 class="font-header font-bold text-sm tracking-wider text-white">JARVIS <span class="text-cyan-400">HQ</span></h1>
            <p class="font-tech text-[10px] text-cyan-400/70 tracking-widest">PRIVATE OS V1.0</p>
          </div>
        </div>

        <!-- Mute / Sound Toggle Button -->
        <button id="mute-toggle-btn" class="p-1.5 rounded-md bg-slate-900 border border-slate-700/50 text-gray-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors" title="Toggle UI Sound Effects">
          ${currentMuted ? `🔇` : `🔊`}
        </button>
      </div>

      <!-- Navigation List -->
      <nav class="mt-6 flex flex-col gap-1.5" id="nav-list">
        ${navItems.map(item => `
          <button data-id="${item.id}" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-tech text-xs tracking-wider transition-all duration-200 group ${activeView === item.id ? 'bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.15)]' : 'text-gray-400 hover:bg-slate-900/80 hover:text-gray-200 border border-transparent'}">
            <div class="flex items-center gap-3">
              <span class="text-[10px] opacity-50 group-hover:opacity-100 group-hover:text-cyan-400 transition-opacity">${item.code}</span>
              <span class="font-sans font-medium tracking-wide">${item.label}</span>
            </div>
            <div class="w-1.5 h-1.5 rounded-full ${activeView === item.id ? 'bg-cyan-400 shadow-[0_0_8px_#38bdf8]' : 'bg-slate-700 opacity-0 group-hover:opacity-100'} transition-all"></div>
          </button>
        `).join('')}
      </nav>
    </div>

    <!-- Bottom Profile Widget & Quick Switcher -->
    <div class="pt-4 border-t border-sky-500/15">
      <div class="glass-panel p-3 flex items-center justify-between cursor-pointer group hover:border-cyan-400/60 transition-all" id="profile-switch-btn">
        <div class="flex items-center gap-3">
          <div class="relative w-9 h-9 rounded-full overflow-hidden border border-cyan-400/40 p-0.5 bg-slate-950">
            <img src="./assets/${activeUser}.jpg" alt="${activeUser}" class="w-full h-full object-cover rounded-full" />
          </div>
          <div class="text-left">
            <div class="font-sans text-xs font-bold text-white capitalize group-hover:text-cyan-300 transition-colors">${activeUser === 'miguel' ? 'Miguel Adriel' : 'Gabriel Ribeiro'}</div>
            <div class="font-tech text-[10px] text-cyan-400">OPERATOR ONLINE</div>
          </div>
        </div>
        <span class="font-tech text-xs text-gray-500 group-hover:text-cyan-300">⇄</span>
      </div>
    </div>
  `;

  // Attach Event Handlers
  const buttons = sidebar.querySelectorAll('#nav-list button');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const viewId = btn.getAttribute('data-id');
      if (viewId !== activeView) {
        soundFx.playClick();
        onNavigate(viewId);
      }
    });
  });

  const profileBtn = sidebar.querySelector('#profile-switch-btn');
  profileBtn.addEventListener('click', () => {
    soundFx.playScan();
    const newUser = activeUser === 'miguel' ? 'gabriel' : 'miguel';
    onSwitchUser(newUser);
  });

  const muteBtn = sidebar.querySelector('#mute-toggle-btn');
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isMutedNow = soundFx.toggleMute();
    muteBtn.innerHTML = isMutedNow ? '🔇' : '🔊';
    onToggleMute(isMutedNow);
  });

  return sidebar;
}

// Mobile Bottom Floating HUD Navigation Bar
export function createMobileNav(activeView, onNavigate) {
  const navItems = [
    { id: 'home', label: 'HOME', icon: '🏠' },
    { id: 'finances', label: 'FIN', icon: '💰' },
    { id: 'business', label: 'BIZ', icon: '🚀' },
    { id: 'world', label: 'WORLD', icon: '🌍' },
    { id: 'missions', label: 'GOALS', icon: '🎯' },
    { id: 'duo', label: 'DUO', icon: '👥' }
  ];

  const mobileNav = document.createElement('div');
  mobileNav.className = "fixed bottom-3 left-3 right-3 z-40 bg-[#090d14]/95 backdrop-blur-xl border border-sky-500/20 rounded-2xl p-2 flex items-center justify-around md:hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]";

  mobileNav.innerHTML = navItems.map(item => `
    <button data-id="${item.id}" class="flex flex-col items-center py-1.5 px-3 rounded-xl transition-all ${activeView === item.id ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-gray-400'}">
      <span class="text-sm">${item.icon}</span>
      <span class="font-tech text-[9px] tracking-wider mt-0.5">${item.label}</span>
    </button>
  `).join('');

  mobileNav.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      soundFx.playClick();
      onNavigate(btn.getAttribute('data-id'));
    });
  });

  return mobileNav;
}
