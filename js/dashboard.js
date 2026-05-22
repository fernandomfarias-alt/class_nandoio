/**
 * Dashboard Page JavaScript
 * Handles dashboard functionality
 */

class DashboardManager {
  constructor() {
    this.init();
  }

  /**
   * Initialize dashboard
   */
  init() {
    if (!auth.isLoggedIn()) return;

    this.setupEventListeners();
    this.renderDashboard();
    this.updateUserInfo();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Create classroom button
    const createBtn = document.getElementById('createClassroomBtn');
    if (createBtn && auth.isTeacher()) {
      createBtn.addEventListener('click', () => this.showCreateClassroomModal());
    }

    // Join classroom button
    const joinBtn = document.getElementById('joinClassroomBtn');
    if (joinBtn && auth.isStudent()) {
      joinBtn.addEventListener('click', () => this.showJoinClassroomModal());
    }

    // Sidebar navigation
    document.querySelectorAll('[data-nav]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.nav;
        this.navigate(page);
      });
    });
  }

  /**
   * Render dashboard content
   */
  renderDashboard() {
    if (auth.isTeacher()) {
      this.renderTeacherDashboard();
    } else {
      this.renderStudentDashboard();
    }
  }

  /**
   * Render teacher dashboard
   */
  renderTeacherDashboard() {
    const classroomsContainer = document.getElementById('classroomsGrid');
    if (!classroomsContainer) return;

    const classrooms = storage.getClassroomsByTeacher(auth.currentUser.id);

    if (classrooms.length === 0) {
      classroomsContainer.innerHTML = `
        <div class="empty-state">
          <p>Nenhuma sala de aula criada</p>
          <button class="btn btn-primary" id="createClassroomBtn">
            Criar primeira sala
          </button>
        </div>
      `;
      document.getElementById('createClassroomBtn').addEventListener('click', 
        () => this.showCreateClassroomModal());
      return;
    }

    classroomsContainer.innerHTML = classrooms.map(classroom => `
      <div class="classroom-card" data-id="${classroom.id}">
        <div class="classroom-banner" style="background-image: url('${classroom.banner}')"></div>
        <div class="classroom-content">
          <h3 class="classroom-title">${this.escapeHtml(classroom.name)}</h3>
          <p class="classroom-subject">${this.escapeHtml(classroom.subject)}</p>
          <p class="classroom-description">${this.escapeHtml(classroom.description)}</p>
          <div class="classroom-meta">
            <span class="classroom-members">👥 ${classroom.members.length} membros</span>
            <span class="classroom-code">📌 ${classroom.inviteCode}</span>
          </div>
          <div class="classroom-actions">
            <button class="btn btn-small btn-primary" data-action="open">Abrir</button>
            <button class="btn btn-small btn-secondary" data-action="edit">Editar</button>
            <button class="btn btn-small btn-danger" data-action="delete">Deletar</button>
          </div>
        </div>
      </div>
    `).join('');

    // Setup card actions
    classroomsContainer.querySelectorAll('.classroom-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-action]')) return;
        window.location.href = `classroom.html?id=${card.dataset.id}`;
      });

      card.querySelector('[data-action="open"]').addEventListener('click', () => {
        window.location.href = `classroom.html?id=${card.dataset.id}`;
      });

      card.querySelector('[data-action="edit"]').addEventListener('click', () => {
        this.showEditClassroomModal(card.dataset.id);
      });

      card.querySelector('[data-action="delete"]').addEventListener('click', () => {
        this.deleteClassroom(card.dataset.id);
      });
    });
  }

  /**
   * Render student dashboard
   */
  renderStudentDashboard() {
    const classroomsContainer = document.getElementById('classroomsGrid');
    if (!classroomsContainer) return;

    const classrooms = storage.getStudentClassrooms(auth.currentUser.id);

    if (classrooms.length === 0) {
      classroomsContainer.innerHTML = `
        <div class="empty-state">
          <p>Você ainda não entrou em nenhuma sala</p>
          <button class="btn btn-primary" id="joinClassroomBtn">
            Entrar em uma sala
          </button>
        </div>
      `;
      document.getElementById('joinClassroomBtn').addEventListener('click',
        () => this.showJoinClassroomModal());
      return;
    }

    classroomsContainer.innerHTML = classrooms.map(classroom => `
      <div class="classroom-card" data-id="${classroom.id}">
        <div class="classroom-banner" style="background-image: url('${classroom.banner}')"></div>
        <div class="classroom-content">
          <h3 class="classroom-title">${this.escapeHtml(classroom.name)}</h3>
          <p class="classroom-subject">${this.escapeHtml(classroom.subject)}</p>
          <p class="classroom-description">${this.escapeHtml(classroom.description)}</p>
          <div class="classroom-meta">
            <span class="classroom-members">👥 ${classroom.members.length} membros</span>
            <span class="classroom-teacher">👨‍🏫 ${storage.getUserById(classroom.teacher).name}</span>
          </div>
          <div class="classroom-actions">
            <button class="btn btn-small btn-primary" data-action="open">Abrir</button>
          </div>
        </div>
      </div>
    `).join('');

    // Setup card actions
    classroomsContainer.querySelectorAll('.classroom-card').forEach(card => {
      card.addEventListener('click', () => {
        window.location.href = `classroom.html?id=${card.dataset.id}`;
      });
    });
  }

  /**
   * Update user info in header
   */
  updateUserInfo() {
    const userNameElement = document.getElementById('userName');
    const userAvatarElement = document.getElementById('userAvatar');

    if (userNameElement) {
      userNameElement.textContent = auth.currentUser.name;
    }

    if (userAvatarElement) {
      userAvatarElement.src = auth.currentUser.avatar;
      userAvatarElement.alt = auth.currentUser.name;
    }
  }

  /**
   * Show create classroom modal
   */
  showCreateClassroomModal() {
    const content = `
      <form id="createClassroomForm" class="form">
        <div class="form-group">
          <label for="className">Nome da Sala *</label>
          <input type="text" id="className" placeholder="Ex: Introdução à Programação" required>
        </div>
        <div class="form-group">
          <label for="classSubject">Disciplina *</label>
          <input type="text" id="classSubject" placeholder="Ex: Programação" required>
        </div>
        <div class="form-group">
          <label for="classDescription">Descrição</label>
          <textarea id="classDescription" placeholder="Descrição da sala..." rows="3"></textarea>
        </div>
        <div class="form-group">
          <label for="classBanner">URL do Banner</label>
          <input type="url" id="classBanner" placeholder="https://images.unsplash.com/...">
        </div>
      </form>
    `;

    notifier.modal('Criar Sala de Aula', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Criar',
        type: 'primary',
        onClick: () => this.createClassroom()
      }
    ]);
  }

  /**
   * Create classroom
   */
  createClassroom() {
    const form = document.getElementById('createClassroomForm');
    if (!form) return;

    const name = document.getElementById('className').value.trim();
    const subject = document.getElementById('classSubject').value.trim();
    const description = document.getElementById('classDescription').value.trim();
    const banner = document.getElementById('classBanner').value.trim();

    if (!name || !subject) {
      notifier.error('Preencha os campos obrigatórios');
      return;
    }

    const classroom = storage.createClassroom({
      name,
      subject,
      description,
      banner: banner || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      teacher: auth.currentUser.id,
      inviteCode: app.generateInviteCode()
    });

    notifier.success('Sala de aula criada com sucesso!');
    setTimeout(() => this.renderDashboard(), 500);
  }

  /**
   * Show edit classroom modal
   */
  showEditClassroomModal(classroomId) {
    const classroom = storage.getClassroomById(classroomId);
    if (!classroom) return;

    const content = `
      <form id="editClassroomForm" class="form">
        <div class="form-group">
          <label for="editClassName">Nome da Sala *</label>
          <input type="text" id="editClassName" value="${this.escapeHtml(classroom.name)}" required>
        </div>
        <div class="form-group">
          <label for="editClassSubject">Disciplina *</label>
          <input type="text" id="editClassSubject" value="${this.escapeHtml(classroom.subject)}" required>
        </div>
        <div class="form-group">
          <label for="editClassDescription">Descrição</label>
          <textarea id="editClassDescription" rows="3">${this.escapeHtml(classroom.description)}</textarea>
        </div>
      </form>
    `;

    notifier.modal('Editar Sala de Aula', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Salvar',
        type: 'primary',
        onClick: () => {
          const name = document.getElementById('editClassName').value.trim();
          const subject = document.getElementById('editClassSubject').value.trim();
          const description = document.getElementById('editClassDescription').value.trim();

          if (!name || !subject) {
            notifier.error('Preencha os campos obrigatórios');
            return;
          }

          storage.updateClassroom(classroomId, { name, subject, description });
          notifier.success('Sala atualizada com sucesso!');
          setTimeout(() => this.renderDashboard(), 500);
        }
      }
    ]);
  }

  /**
   * Delete classroom
   */
  deleteClassroom(classroomId) {
    const classroom = storage.getClassroomById(classroomId);
    notifier.confirm(
      'Deletar Sala',
      `Tem certeza que deseja deletar "${classroom.name}"? Esta ação não pode ser desfeita.`,
      () => {
        storage.deleteClassroom(classroomId);
        notifier.success('Sala deletada com sucesso!');
        setTimeout(() => this.renderDashboard(), 500);
      }
    );
  }

  /**
   * Show join classroom modal
   */
  showJoinClassroomModal() {
    const content = `
      <form id="joinClassroomForm" class="form">
        <div class="form-group">
          <label for="inviteCode">Código de Convite *</label>
          <input type="text" id="inviteCode" placeholder="Ex: PROG2024" maxlength="10" required>
        </div>
        <p class="form-help">Peça ao seu professor o código de convite da sala</p>
      </form>
    `;

    notifier.modal('Entrar em uma Sala', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Entrar',
        type: 'primary',
        onClick: () => this.joinClassroom()
      }
    ]);
  }

  /**
   * Join classroom
   */
  joinClassroom() {
    const inviteCode = document.getElementById('inviteCode').value.trim().toUpperCase();

    if (!inviteCode) {
      notifier.error('Digite o código de convite');
      return;
    }

    const classroom = storage.getClassrooms().find(c => c.inviteCode === inviteCode);

    if (!classroom) {
      notifier.error('Código de convite inválido');
      return;
    }

    if (classroom.members.includes(auth.currentUser.id)) {
      notifier.warning('Você já está nesta sala');
      return;
    }

    storage.joinClassroom(classroom.id, auth.currentUser.id);
    notifier.success(`Você entrou em "${classroom.name}"!`);
    setTimeout(() => this.renderDashboard(), 500);
  }

  /**
   * Navigate to page
   */
  navigate(page) {
    window.location.href = `${page}.html`;
  }

  /**
   * Escape HTML
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new DashboardManager();
});
