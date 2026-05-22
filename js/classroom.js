/**
 * Classroom Page JavaScript
 * Handles classroom stream, posts, and assignments
 */

class ClassroomManager {
  constructor() {
    this.classroomId = this.getClassroomIdFromURL();
    this.init();
  }

  /**
   * Initialize classroom
   */
  init() {
    if (!auth.isLoggedIn() || !this.classroomId) {
      window.location.href = 'dashboard.html';
      return;
    }

    const classroom = storage.getClassroomById(this.classroomId);
    if (!classroom || !classroom.members.includes(auth.currentUser.id)) {
      window.location.href = 'dashboard.html';
      return;
    }

    this.setupEventListeners();
    this.renderClassroom();
    this.updatePageTitle();
  }

  /**
   * Get classroom ID from URL
   */
  getClassroomIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Post button
    const postBtn = document.getElementById('postBtn');
    if (postBtn && auth.isTeacher()) {
      postBtn.addEventListener('click', () => this.showPostModal());
    }

    // Create assignment button
    const assignBtn = document.getElementById('createAssignmentBtn');
    if (assignBtn && auth.isTeacher()) {
      assignBtn.addEventListener('click', () => this.showAssignmentModal());
    }

    // Back button
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => window.location.href = 'dashboard.html');
    }

    // Tab navigation
    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchTab(tab.dataset.tab);
      });
    });
  }

  /**
   * Switch tab
   */
  switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update tab content
    document.querySelectorAll('[data-tab-content]').forEach(content => {
      content.classList.remove('active');
    });
    document.querySelector(`[data-tab-content="${tabName}"]`).classList.add('active');

    // Render content
    if (tabName === 'stream') {
      this.renderStream();
    } else if (tabName === 'assignments') {
      this.renderAssignments();
    } else if (tabName === 'members') {
      this.renderMembers();
    } else if (tabName === 'grades') {
      this.renderGrades();
    }
  }

  /**
   * Render classroom
   */
  renderClassroom() {
    const classroom = storage.getClassroomById(this.classroomId);
    if (!classroom) return;

    // Update header
    document.getElementById('classroomBanner').style.backgroundImage = `url('${classroom.banner}')`;
    document.getElementById('classroomName').textContent = classroom.name;
    document.getElementById('classroomSubject').textContent = classroom.subject;
    document.getElementById('classroomDescription').textContent = classroom.description;

    // Update info
    const memberCount = classroom.members.length;
    const assignmentCount = storage.getClassroomAssignments(this.classroomId).length;
    document.getElementById('memberCount').textContent = memberCount;
    document.getElementById('assignmentCount').textContent = assignmentCount;

    // Show invite code for teacher
    if (auth.isTeacher()) {
      const inviteCodeElement = document.getElementById('inviteCode');
      if (inviteCodeElement) {
        inviteCodeElement.textContent = classroom.inviteCode;
      }
      const copyBtn = document.getElementById('copyInviteCodeBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => this.copyToClipboard(classroom.inviteCode));
      }
    }

    // Render default tab
    this.renderStream();
  }

  /**
   * Render stream (posts)
   */
  renderStream() {
    const container = document.querySelector('[data-tab-content="stream"]');
    if (!container) return;

    const posts = storage.getClassroomPosts(this.classroomId);

    let html = '';

    if (auth.isTeacher()) {
      html += `
        <div class="post-composer">
          <div class="post-composer-header">
            <img src="${auth.currentUser.avatar}" alt="${auth.currentUser.name}" class="avatar-sm">
            <div class="post-composer-content">
              <button id="postBtn" class="btn btn-block btn-outline">
                Postar anúncio...
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (posts.length === 0) {
      html += '<p class="empty-state">Nenhum post ainda</p>';
    } else {
      html += posts.map(post => this.renderPostHTML(post)).join('');
    }

    container.innerHTML = html;

    // Setup post event listeners
    if (auth.isTeacher()) {
      document.getElementById('postBtn').addEventListener('click', () => this.showPostModal());
    }

    // Setup post actions
    container.querySelectorAll('.post-actions button').forEach(btn => {
      const action = btn.dataset.action;
      const postId = btn.closest('.post').dataset.id;

      if (action === 'comment') {
        btn.addEventListener('click', () => this.showCommentModal(postId));
      } else if (action === 'react') {
        btn.addEventListener('click', () => this.showReactionPicker(btn, postId));
      } else if (action === 'pin') {
        btn.addEventListener('click', () => {
          storage.togglePin(postId);
          this.renderStream();
        });
      }
    });
  }

  /**
   * Render post HTML
   */
  renderPostHTML(post) {
    const author = storage.getUserById(post.authorId);
    const classroom = storage.getClassroomById(post.classroomId);
    const isPinned = post.isPinned;

    let html = `
      <div class="post" data-id="${post.id}">
        <div class="post-header">
          <div class="post-author">
            <img src="${author.avatar}" alt="${author.name}" class="avatar-sm">
            <div class="post-author-info">
              <strong>${this.escapeHtml(author.name)}</strong>
              <span class="post-role">${author.role === 'teacher' ? '👨‍🏫 Professor' : '👤 Aluno'}</span>
              <small class="post-time">${app.formatTime(post.createdAt)}</small>
            </div>
          </div>
          ${isPinned ? '<span class="pin-badge">📌 Fixado</span>' : ''}
        </div>

        <div class="post-content">
          <p>${this.escapeHtml(post.content).replace(/\n/g, '<br>')}</p>
        </div>

        <div class="post-reactions">
          ${Object.entries(post.reactions).map(([emoji, count]) => `
            <button class="reaction-badge">
              ${emoji} <span>${count}</span>
            </button>
          `).join('')}
        </div>

        <div class="post-comments-section">
          <strong>${post.comments.length} comentário${post.comments.length !== 1 ? 's' : ''}</strong>
          ${post.comments.slice(0, 2).map(comment => {
            const commentAuthor = storage.getUserById(comment.authorId);
            return `
              <div class="comment">
                <img src="${commentAuthor.avatar}" alt="${commentAuthor.name}" class="avatar-xs">
                <div class="comment-content">
                  <strong>${this.escapeHtml(commentAuthor.name)}</strong>
                  <p>${this.escapeHtml(comment.content)}</p>
                  <small>${app.formatTime(comment.createdAt)}</small>
                </div>
              </div>
            `;
          }).join('')}
          ${post.comments.length > 2 ? `<a href="#" class="view-more">Ver mais comentários</a>` : ''}
        </div>

        <div class="post-actions">
          <button class="btn-action" data-action="comment" title="Comentar">
            💬 Comentar
          </button>
          <button class="btn-action" data-action="react" title="Reagir">
            👍 Reagir
          </button>
          ${auth.currentUser.id === post.authorId ? `
            <button class="btn-action" data-action="pin" title="Fixar">
              ${isPinned ? '📌 Desfixar' : '📌 Fixar'}
            </button>
          ` : ''}
        </div>
      </div>
    `;

    return html;
  }

  /**
   * Show post modal
   */
  showPostModal() {
    const content = `
      <form id="postForm" class="form">
        <div class="form-group">
          <label>Conteúdo *</label>
          <textarea id="postContent" placeholder="Compartilhe algo com sua turma..." rows="4" required></textarea>
        </div>
      </form>
    `;

    notifier.modal('Novo Anúncio', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Postar',
        type: 'primary',
        onClick: () => {
          const content = document.getElementById('postContent').value.trim();
          if (!content) {
            notifier.error('Digite o conteúdo do post');
            return;
          }

          storage.createPost({
            classroomId: this.classroomId,
            authorId: auth.currentUser.id,
            content,
            isPinned: false
          });

          notifier.success('Post publicado!');
          setTimeout(() => this.renderStream(), 500);
        }
      }
    ]);
  }

  /**
   * Show comment modal
   */
  showCommentModal(postId) {
    const content = `
      <form id="commentForm" class="form">
        <div class="form-group">
          <label>Comentário *</label>
          <textarea id="commentContent" placeholder="Adicione um comentário..." rows="3" required></textarea>
        </div>
      </form>
    `;

    notifier.modal('Adicionar Comentário', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Comentar',
        type: 'primary',
        onClick: () => {
          const commentContent = document.getElementById('commentContent').value.trim();
          if (!commentContent) {
            notifier.error('Digite o comentário');
            return;
          }

          storage.addComment(postId, {
            authorId: auth.currentUser.id,
            content: commentContent
          });

          notifier.success('Comentário adicionado!');
          setTimeout(() => this.renderStream(), 500);
        }
      }
    ]);
  }

  /**
   * Show reaction picker
   */
  showReactionPicker(button, postId) {
    const emojis = ['👍', '❤️', '😂', '😲', '😢', '😠'];
    const picker = document.createElement('div');
    picker.className = 'emoji-picker';

    emojis.forEach(emoji => {
      const btn = document.createElement('button');
      btn.textContent = emoji;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        storage.addReaction(postId, emoji);
        picker.remove();
        this.renderStream();
      });
      picker.appendChild(btn);
    });

    button.parentElement.appendChild(picker);

    // Close on outside click
    setTimeout(() => {
      document.addEventListener('click', function closeReactionPicker(e) {
        if (!e.target.closest('.emoji-picker') && !e.target.closest('[data-action="react"]')) {
          picker.remove();
          document.removeEventListener('click', closeReactionPicker);
        }
      });
    }, 0);
  }

  /**
   * Render assignments tab
   */
  renderAssignments() {
    const container = document.querySelector('[data-tab-content="assignments"]');
    if (!container) return;

    const assignments = storage.getClassroomAssignments(this.classroomId);

    let html = '';

    if (auth.isTeacher()) {
      html += `
        <button id="createAssignmentBtn" class="btn btn-primary">
          ➕ Criar Atividade
        </button>
      `;
    }

    if (assignments.length === 0) {
      html += '<p class="empty-state">Nenhuma atividade ainda</p>';
    } else {
      html += '<div class="assignments-grid">';
      assignments.forEach(assignment => {
        const daysLeft = this.getDaysUntilDue(assignment.dueDate);
        const isOverdue = daysLeft < 0;
        const isSubmitted = assignment.submissions.some(s => s.studentId === auth.currentUser.id);
        const submission = assignment.submissions.find(s => s.studentId === auth.currentUser.id);

        html += `
          <div class="assignment-card" data-id="${assignment.id}">
            <div class="assignment-header">
              <h4>${this.escapeHtml(assignment.title)}</h4>
              <span class="assignment-points">${assignment.points} pts</span>
            </div>
            <p class="assignment-description">${this.escapeHtml(assignment.instructions.substring(0, 100))}...</p>
            <div class="assignment-meta">
              <span class="due-date ${isOverdue ? 'overdue' : ''}">
                📅 ${app.formatDate(assignment.dueDate)}
                ${daysLeft > 0 ? `(${daysLeft}d)` : isOverdue ? '(Atrasado)' : '(Hoje)'}
              </span>
            </div>
            ${auth.isStudent() && submission ? `
              <div class="submission-status">
                <span class="badge badge-success">✓ Entregue</span>
                ${submission.grade !== undefined ? `
                  <span class="badge badge-info">Nota: ${submission.grade}</span>
                ` : ''}
              </div>
            ` : ''}
            <button class="btn btn-small btn-primary" data-action="view">
              Ver Detalhes
            </button>
          </div>
        `;
      });
      html += '</div>';
    }

    container.innerHTML = html;

    if (auth.isTeacher()) {
      document.getElementById('createAssignmentBtn').addEventListener('click',
        () => this.showAssignmentModal());
    }

    // Setup view details buttons
    container.querySelectorAll('[data-action="view"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const assignmentId = btn.closest('.assignment-card').dataset.id;
        window.location.href = `assignments.html?classroom=${this.classroomId}&assignment=${assignmentId}`;
      });
    });
  }

  /**
   * Show assignment modal
   */
  showAssignmentModal() {
    const content = `
      <form id="assignmentForm" class="form">
        <div class="form-group">
          <label for="assignmentTitle">Título *</label>
          <input type="text" id="assignmentTitle" placeholder="Ex: Projeto HTML" required>
        </div>
        <div class="form-group">
          <label for="assignmentInstructions">Instruções *</label>
          <textarea id="assignmentInstructions" placeholder="Descreva a atividade..." rows="4" required></textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="assignmentDueDate">Data de Entrega *</label>
            <input type="date" id="assignmentDueDate" required>
          </div>
          <div class="form-group">
            <label for="assignmentPoints">Pontos *</label>
            <input type="number" id="assignmentPoints" value="100" min="1" required>
          </div>
        </div>
      </form>
    `;

    notifier.modal('Criar Atividade', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Criar',
        type: 'primary',
        onClick: () => {
          const title = document.getElementById('assignmentTitle').value.trim();
          const instructions = document.getElementById('assignmentInstructions').value.trim();
          const dueDate = document.getElementById('assignmentDueDate').value;
          const points = parseInt(document.getElementById('assignmentPoints').value);

          if (!title || !instructions || !dueDate || !points) {
            notifier.error('Preencha todos os campos obrigatórios');
            return;
          }

          storage.createAssignment({
            classroomId: this.classroomId,
            title,
            instructions,
            dueDate,
            points
          });

          notifier.success('Atividade criada!');
          setTimeout(() => this.renderAssignments(), 500);
        }
      }
    ]);
  }

  /**
   * Render members tab
   */
  renderMembers() {
    const container = document.querySelector('[data-tab-content="members"]');
    if (!container) return;

    const classroom = storage.getClassroomById(this.classroomId);
    const members = classroom.members.map(id => storage.getUserById(id));

    let html = '<div class="members-grid">';

    members.forEach(member => {
      const isTeacher = member.id === classroom.teacher;
      html += `
        <div class="member-card">
          <img src="${member.avatar}" alt="${member.name}" class="avatar-lg">
          <h4>${this.escapeHtml(member.name)}</h4>
          <p class="member-role">${isTeacher ? '👨‍🏫 Professor' : '👤 Aluno'}</p>
          <p class="member-bio">${this.escapeHtml(member.bio)}</p>
        </div>
      `;
    });

    html += '</div>';
    container.innerHTML = html;
  }

  /**
   * Render grades tab (for students)
   */
  renderGrades() {
    const container = document.querySelector('[data-tab-content="grades"]');
    if (!container) return;

    if (auth.isTeacher()) {
      container.innerHTML = '<p class="empty-state">Professores não têm notas</p>';
      return;
    }

    const assignments = storage.getClassroomAssignments(this.classroomId);
    const submissions = assignments
      .map(a => ({ assignment: a, submission: a.submissions.find(s => s.studentId === auth.currentUser.id) }))
      .filter(item => item.submission && item.submission.grade !== undefined);

    if (submissions.length === 0) {
      container.innerHTML = '<p class="empty-state">Nenhuma nota disponível</p>';
      return;
    }

    let totalPoints = 0;
    let earnedPoints = 0;

    let html = '<div class="grades-table">';
    html += `
      <table>
        <thead>
          <tr>
            <th>Atividade</th>
            <th>Nota</th>
            <th>Pontos</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
    `;

    submissions.forEach(item => {
      const { assignment, submission } = item;
      totalPoints += assignment.points;
      earnedPoints += submission.grade * assignment.points / 100;

      html += `
        <tr>
          <td>${this.escapeHtml(assignment.title)}</td>
          <td><strong>${submission.grade}</strong></td>
          <td>${assignment.points}</td>
          <td>${this.escapeHtml(submission.feedback || '-')}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
      <div class="grades-summary">
        <h4>Resumo</h4>
        <p>Pontos Totais: ${earnedPoints.toFixed(1)} / ${totalPoints}</p>
        <div class="progress-bar">
          <div class="progress" style="width: ${(earnedPoints / totalPoints * 100).toFixed(1)}%"></div>
        </div>
      </div>
    </div>
    `;

    container.innerHTML = html;
  }

  /**
   * Get days until due date
   */
  getDaysUntilDue(dueDate) {
    const due = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diff = due - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  /**
   * Update page title
   */
  updatePageTitle() {
    const classroom = storage.getClassroomById(this.classroomId);
    document.title = `${classroom.name} - Classroom do nandin`;
  }

  /**
   * Copy to clipboard
   */
  copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      notifier.success('Código copiado!');
    });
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
  new ClassroomManager();
});
