/**
 * Dark Mode Manager
 * Handles dark mode toggle and persistence
 */

class DarkModeManager {
  constructor() {
    this.init();
  }

  /**
   * Initialize dark mode
   */
  init() {
    const settings = storage.getSettings();
    if (settings.darkMode) {
      this.enable();
    }
    this.setupToggleListener();
  }

  /**
   * Enable dark mode
   */
  enable() {
    document.documentElement.setAttribute('data-theme', 'dark');
    storage.updateSettings({ darkMode: true });
  }

  /**
   * Disable dark mode
   */
  disable() {
    document.documentElement.setAttribute('data-theme', 'light');
    storage.updateSettings({ darkMode: false });
  }

  /**
   * Toggle dark mode
   */
  toggle() {
    const settings = storage.getSettings();
    if (settings.darkMode) {
      this.disable();
    } else {
      this.enable();
    }
  }

  /**
   * Get current state
   */
  isDark() {
    return storage.getSettings().darkMode;
  }

  /**
   * Setup toggle button listener
   */
  setupToggleListener() {
    const toggleButton = document.getElementById('darkModeToggle');
    if (toggleButton) {
      toggleButton.addEventListener('click', () => {
        this.toggle();
        this.updateToggleButton();
      });
    }
  }

  /**
   * Update toggle button appearance
   */
  updateToggleButton() {
    const toggleButton = document.getElementById('darkModeToggle');
    if (toggleButton) {
      const isDark = this.isDark();
      toggleButton.innerHTML = isDark ? '☀️' : '🌙';
      toggleButton.title = isDark ? 'Modo claro' : 'Modo escuro';
    }
  }
}

// Create global instance
const darkMode = new DarkModeManager();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  darkMode.updateToggleButton();
});
