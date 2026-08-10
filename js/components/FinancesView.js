import { soundFx } from '../audio.js';

export function createFinancesView(userData, sharedData) {
  const fin = userData.finances;
  const container = document.createElement('div');
  container.className = "w-full max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6 animate-fade-in";

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sky-500/15">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-tech text-xs tracking-widest text-cyan-400">FINANCIAL ENGINE</span>
          <span class="tech-badge">MOCK CAPITAL DATA</span>
        </div>
        <h1 class="font-header text-3xl font-bold text-white mt-1">ROAD TO FINANCIAL FREEDOM</h1>
      </div>

      <!-- Financial Milestone Celebration Trigger -->
      <button id="trigger-milestone-btn" class="glass-button glass-button-primary">
        <span>✨ SIMULATE MILESTONE</span>
      </button>
    </div>

    <!-- Freedom Roadmap Progress Bar -->
    <div class="glass-panel p-6 relative overflow-hidden">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
        <div>
          <span class="font-tech text-xs text-gray-400">TARGET FREEDOM CAPITAL</span>
          <div class="font-header text-2xl font-bold text-white">R$ ${fin.goal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        </div>
        <div class="text-right">
          <span class="font-tech text-xs text-cyan-400">CURRENT PORTFOLIO</span>
          <div class="font-header text-2xl font-bold text-cyan-300">R$ ${fin.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${fin.roadProgress}%)</div>
        </div>
      </div>

      <!-- Animated Progress Bar -->
      <div class="w-full bg-slate-950 h-4 rounded-full overflow-hidden border border-cyan-500/30 relative">
        <div class="bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(56,189,248,0.5)]" style="width: ${fin.roadProgress}%"></div>
      </div>
      <p class="font-tech text-[11px] text-gray-400 mt-3 flex justify-between">
        <span>Building initial capital reserve...</span>
        <span>Goal: 100.0% Freedom</span>
      </p>
    </div>

    <!-- Monthly Summary Metric Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="glass-panel p-5">
        <span class="font-tech text-xs text-gray-400">AVAILABLE BALANCE</span>
        <div class="font-header text-xl font-bold text-white mt-2">R$ ${fin.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        <span class="font-tech text-[10px] text-emerald-400 mt-1 block">Liquid Capital</span>
      </div>

      <div class="glass-panel p-5">
        <span class="font-tech text-xs text-gray-400">MONTHLY INCOME</span>
        <div class="font-header text-xl font-bold text-emerald-400 mt-2">+ R$ ${fin.income.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        <span class="font-tech text-[10px] text-gray-400 mt-1 block">Remote SaaS & Dev Work</span>
      </div>

      <div class="glass-panel p-5">
        <span class="font-tech text-xs text-gray-400">MONTHLY EXPENSES</span>
        <div class="font-header text-xl font-bold text-rose-400 mt-2">- R$ ${fin.expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        <span class="font-tech text-[10px] text-gray-400 mt-1 block">Cloud Services & Tools</span>
      </div>

      <div class="glass-panel p-5">
        <span class="font-tech text-xs text-gray-400">NET MONTHLY CAPITAL</span>
        <div class="font-header text-xl font-bold text-cyan-300 mt-2">+ R$ ${(fin.income - fin.expenses).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
        <span class="font-tech text-[10px] text-cyan-400 mt-1 block">67.1% Savings Rate</span>
      </div>
    </div>

    <!-- Asset Allocation & Growth Curve Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Growth Curve SVG Chart -->
      <div class="glass-panel p-6 lg:col-span-2 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-header font-bold text-lg text-white">PORTFOLIO GROWTH VELOCITY</h3>
            <span class="tech-badge">6-MONTH TREND</span>
          </div>

          <!-- SVG Interactive Line Chart -->
          <div class="w-full h-48 relative">
            <svg class="w-full h-full overflow-visible" viewBox="0 0 500 160">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.0" />
                </linearGradient>
              </defs>
              <path d="M 0,140 Q 100,110 200,90 T 400,50 T 500,20" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
              <path d="M 0,140 Q 100,110 200,90 T 400,50 T 500,20 L 500,160 L 0,160 Z" fill="url(#chartGrad)" />
              
              <!-- Points -->
              <circle cx="0" cy="140" r="4" fill="#38bdf8" />
              <circle cx="100" cy="115" r="4" fill="#38bdf8" />
              <circle cx="200" cy="90" r="4" fill="#38bdf8" />
              <circle cx="300" cy="70" r="4" fill="#38bdf8" />
              <circle cx="400" cy="50" r="4" fill="#38bdf8" />
              <circle cx="500" cy="20" r="6" fill="#34d399" class="animate-ping" />
            </svg>
          </div>
        </div>

        <div class="flex justify-between font-tech text-xs text-gray-500 pt-4 border-t border-slate-800">
          <span>JAN (R$ 8.5k)</span>
          <span>MAR (R$ 12.1k)</span>
          <span>MAY (R$ 17.5k)</span>
          <span>JUN EST (R$ 21k)</span>
        </div>
      </div>

      <!-- Asset Holdings -->
      <div class="glass-panel p-6 flex flex-col justify-between">
        <div>
          <h3 class="font-header font-bold text-lg text-white mb-4">ASSET ALLOCATION</h3>
          <div class="space-y-4">
            ${fin.investments.map(inv => `
              <div>
                <div class="flex justify-between text-xs font-tech mb-1">
                  <span class="text-gray-300">${inv.name}</span>
                  <span class="text-cyan-300">R$ ${inv.amount.toLocaleString('pt-BR')} (${inv.percent}%)</span>
                </div>
                <div class="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div class="bg-cyan-400 h-full rounded-full" style="width: ${inv.percent}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="mt-6 pt-4 border-t border-slate-800 font-tech text-xs text-gray-400 flex items-center justify-between">
          <span>COMBINED DUO ASSETS</span>
          <span class="text-emerald-400 font-bold">R$ ${sharedData.combinedNetWorth.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

    </div>
  `;

  // Milestone Celebration Button Handler
  const milestoneBtn = container.querySelector('#trigger-milestone-btn');
  milestoneBtn.addEventListener('click', () => {
    soundFx.playSuccess();
    if (window.confetti) {
      window.confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#34d399', '#fbbf24']
      });
    }
  });

  return container;
}
