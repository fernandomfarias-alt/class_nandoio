/**
 * Main Application File
 * Handles global app initialization and utilities
 */

class App {
  constructor() {
    this.init();
  }

  /**
   * Initialize app
   */
  async init() {
    // Load sample data if not exists
    await storage.loadSampleData();

    // Initialize dark mode
    darkMode.init();

    // Check authentication
    this.checkAuth();

    // Setup global event listeners
    this.setupGlobalListeners();
  }

  /**
   * Check if user is authenticated and redirect if needed
   */
  checkAuth() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const publicPages = ['index.html', 'login.html', 'register.html'];
    const isPublicPage = publicPages.includes(currentPage);

    if (auth.isLoggedIn() && isPublicPage) {
      window.location.href = 'dashboard.html';
    } else if (!auth.isLoggedIn() && !isPublicPage) {
      window.location.href = 'login.html';
    }
  }

  /**
   * Setup global event listeners
   */
  setupGlobalListeners() {
    // Logout buttons
    document.querySelectorAll('[data-logout]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        notifier.confirm(
          'Logout',
          'Deseja realmente sair?',
          () => auth.logout()
        );
      });
    });

    // Notification bell
    const notificationBell = document.getElementById('notificationBell');
    if (notificationBell && auth.isLoggedIn()) {
      this.updateNotificationBadge();
      notificationBell.addEventListener('click', () => this.showNotifications());
    }
  }

  /**
   * Update notification badge
   */
  updateNotificationBadge() {
    const bell = document.getElementById('notificationBell');
    if (bell && auth.isLoggedIn()) {
      const count = storage.getUnreadCount(auth.currentUser.id);
      notifier.updateBadge(bell, count);
    }
  }

  /**
   * Show notifications panel
   */
  showNotifications() {
    const notifications = storage.getNotifications(auth.currentUser.id);
    let content = '<div class="notifications-list">';

    if (notifications.length === 0) {
      content += '<p class="empty-state">Nenhuma notificação</p>';
    } else {
      notifications.forEach(notif => {
        const classroom = storage.getClassroomById(notif.classroomId);
        const readClass = notif.read ? 'read' : 'unread';
        content += `
          <div class="notification-item ${readClass}" data-id="${notif.id}">
            <div class="notification-info">
              <p class="notification-message">${notif.message}</p>
              <small class="notification-time">${this.formatTime(notif.createdAt)}</small>
              ${classroom ? `<small class="notification-classroom">${classroom.name}</small>` : ''}
            </div>
            <button class="notification-action" data-close>✕</button>
          </div>
        `;
      });
    }

    content += '</div>';

    const modal = notifier.modal('Notificações', content, [
      {
        label: 'Marcar todas como lidas',
        type: 'secondary',
        onClick: () => {
          storage.markAllNotificationsAsRead(auth.currentUser.id);
          this.updateNotificationBadge();
          this.showNotifications();
        }
      }
    ]);

    // Mark as read on click
    modal.querySelectorAll('.notification-item').forEach(item => {
      const notifId = item.dataset.id;
      item.addEventListener('click', () => {
        storage.markNotificationAsRead(notifId);
        this.updateNotificationBadge();
        this.showNotifications();
      });
    });

    // Close button
    modal.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = btn.closest('.notification-item');
        const notifId = item.dataset.id;
        storage.markNotificationAsRead(notifId);
        this.updateNotificationBadge();
        this.showNotifications();
      });
    });
  }

  /**
   * Format time for display
   */
  formatTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Agora';
    if (minutes < 60) return `há ${minutes} min`;
    if (hours < 24) return `há ${hours}h`;
    if (days < 7) return `há ${days}d`;

    return date.toLocaleDateString('pt-BR');
  }

  /**
   * Format date
   */
  formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
  }

  /**
   * Format datetime
   */
  formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Generate invite code
   */
  generateInviteCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  /**
   * Format file size
   */
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Escape HTML
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Create loading spinner
   */
  createSpinner() {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    return spinner;
  }

  /**
   * Create skeleton loader
   */
  createSkeleton(lines = 3) {
    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton-loader';
    for (let i = 0; i < lines; i++) {
      const line = document.createElement('div');
      line.className = 'skeleton-line';
      skeleton.appendChild(line);
    }
    return skeleton;
  }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new App();
});
