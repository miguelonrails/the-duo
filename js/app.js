import { initialData } from './data.js';
import { soundFx } from './audio.js';
import { createLoginScreen } from './components/LoginScreen.js';
import { createNavigation, createMobileNav } from './components/Navigation.js';
import { createHomeView } from './components/HomeView.js';
import { createFinancesView } from './components/FinancesView.js';
import { createBusinessView } from './components/BusinessView.js';
import { createWorldView } from './components/WorldView.js';
import { createMissionsView } from './components/MissionsView.js';
import { createKnowledgeView } from './components/KnowledgeView.js';
import { createTimelineView } from './components/TimelineView.js';
import { createDreamsView } from './components/DreamsView.js';
import { createDuoView } from './components/DuoView.js';

class JarvisHQApp {
  constructor() {
    this.data = initialData;
    this.activeUser = null; // null triggers LoginScreen
    this.activeView = 'home';
    this.isMuted = false;

    this.appRoot = document.getElementById('app-root');
    this.cursorGlow = document.getElementById('cursor-glow');

    this.initCursorTracker();
    this.render();
  }

  initCursorTracker() {
    if (this.cursorGlow) {
      window.addEventListener('mousemove', (e) => {
        this.cursorGlow.style.left = `${e.clientX}px`;
        this.cursorGlow.style.top = `${e.clientY}px`;
      });
    }
  }

  setAuthenticatedUser(userId) {
    this.activeUser = userId;
    this.activeView = 'home';
    this.render();
  }

  switchUser(newUser) {
    this.activeUser = newUser;
    this.render();
  }

  navigate(viewId) {
    this.activeView = viewId;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMute(isMuted) {
    this.isMuted = isMuted;
  }

  render() {
    this.appRoot.innerHTML = '';

    // If not authenticated, render Login Screen
    if (!this.activeUser) {
      const login = createLoginScreen((userId) => this.setAuthenticatedUser(userId));
      this.appRoot.appendChild(login);
      return;
    }

    // Main Dashboard Layout
    const mainWrapper = document.createElement('div');
    mainWrapper.className = "min-h-screen bg-[#05070a] text-gray-100 flex flex-col md:flex-row hud-grid-bg relative";

    // Sidebar Navigation (Desktop)
    const sidebar = createNavigation(
      this.activeView,
      this.activeUser,
      (viewId) => this.navigate(viewId),
      (newUser) => this.switchUser(newUser),
      this.isMuted,
      (muted) => this.toggleMute(muted)
    );
    mainWrapper.appendChild(sidebar);

    // Mobile Bottom Navigation Bar
    const mobileNav = createMobileNav(
      this.activeView,
      (viewId) => this.navigate(viewId)
    );
    mainWrapper.appendChild(mobileNav);

    // Main View Content Container
    const contentArea = document.createElement('main');
    contentArea.className = "flex-1 md:ml-64 p-4 md:p-8 mb-20 md:mb-0 relative z-10 transition-all duration-300";

    const userData = this.data.users[this.activeUser];
    const sharedData = this.data.shared;

    let viewNode;
    switch (this.activeView) {
      case 'home':
        viewNode = createHomeView(userData, sharedData, (v) => this.navigate(v));
        break;
      case 'finances':
        viewNode = createFinancesView(userData, sharedData);
        break;
      case 'business':
        viewNode = createBusinessView(userData, sharedData, () => this.render());
        break;
      case 'world':
        viewNode = createWorldView(userData, sharedData);
        break;
      case 'missions':
        viewNode = createMissionsView(userData, sharedData);
        break;
      case 'knowledge':
        viewNode = createKnowledgeView(userData, sharedData);
        break;
      case 'timeline':
        viewNode = createTimelineView(userData, sharedData);
        break;
      case 'dreams':
        viewNode = createDreamsView(userData, sharedData);
        break;
      case 'duo':
        viewNode = createDuoView(this.data);
        break;
      default:
        viewNode = createHomeView(userData, sharedData, (v) => this.navigate(v));
    }

    contentArea.appendChild(viewNode);
    mainWrapper.appendChild(contentArea);

    this.appRoot.appendChild(mainWrapper);
  }
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new JarvisHQApp();
});
