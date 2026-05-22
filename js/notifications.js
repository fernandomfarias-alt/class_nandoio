/**
 * Notifications System
 * Handles notification display and management
 */

class NotificationManager {
  constructor() {
    this.createContainer();
  }

  /**
   * Create notifications container
   */
  createContainer() {
    if (!document.getElementById('notifications-container')) {
      const container = document.createElement('div');
      container.id = 'notifications-container';
      container.className = 'notifications-container';
      document.body.appendChild(container);
    }
  }

  /**
   * Show toast notification
   */
  toast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-content">
        <span>${message}</span>
        <button class="toast-close">✕</button>
      </div>
    `;

    const container = document.getElementById('notifications-container');
    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.removeToast(toast);
    });

    // Auto remove
    setTimeout(() => {
      this.removeToast(toast);
    }, duration);

    return toast;
  }

  /**
   * Remove toast
   */
  removeToast(toast) {
    toast.classList.add('toast-removing');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }

  /**
   * Show success notification
   */
  success(message, duration = 3000) {
    return this.toast(message, 'success', duration);
  }

  /**
   * Show error notification
   */
  error(message, duration = 5000) {
    return this.toast(message, 'error', duration);
  }

  /**
   * Show warning notification
   */
  warning(message, duration = 4000) {
    return this.toast(message, 'warning', duration);
  }

  /**
   * Show info notification
   */
  info(message, duration = 3000) {
    return this.toast(message, 'info', duration);
  }

  /**
   * Show modal notification
   */
  modal(title, content, buttons = []) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2>${title}</h2>
          <button class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          ${content}
        </div>
        <div class="modal-footer">
          ${buttons.map((btn, i) => `
            <button class="btn btn-${btn.type || 'primary'}" data-action="${i}">
              ${btn.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close button
    modal.querySelector('.modal-close').addEventListener('click', () => {
      modal.remove();
    });

    // Overlay click to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Button clicks
    buttons.forEach((btn, index) => {
      const button = modal.querySelector(`[data-action="${index}"]`);
      if (button && btn.onClick) {
        button.addEventListener('click', () => {
          btn.onClick();
          modal.remove();
        });
      }
    });

    return modal;
  }

  /**
   * Show confirm dialog
   */
  confirm(title, message, onConfirm, onCancel) {
    return this.modal(title, message, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: onCancel || (() => {})
      },
      {
        label: 'Confirmar',
        type: 'danger',
        onClick: onConfirm
      }
    ]);
  }

  /**
   * Create notification badge
   */
  createBadge(count) {
    const badge = document.createElement('span');
    badge.className = 'notification-badge';
    badge.textContent = count;
    return badge;
  }

  /**
   * Update notification badge
   */
  updateBadge(element, count) {
    let badge = element.querySelector('.notification-badge');
    if (count > 0) {
      if (!badge) {
        badge = this.createBadge(count);
        element.appendChild(badge);
      } else {
        badge.textContent = count;
      }
    } else if (badge) {
      badge.remove();
    }
  }
}

// Create global instance
const notifier = new NotificationManager();
