/**
 * Assignments Page JavaScript
 * Handles detailed assignment view and submission
 */

class AssignmentsPageManager {
  constructor() {
    this.classroomId = this.getQueryParam('classroom');
    this.assignmentId = this.getQueryParam('assignment');
    this.init();
  }

  /**
   * Initialize
   */
  init() {
    if (!auth.isLoggedIn() || !this.classroomId || !this.assignmentId) {
      window.location.href = 'dashboard.html';
      return;
    }

    this.setupEventListeners();
    this.renderAssignmentDetails();
  }

  /**
   * Get query parameter
   */
  getQueryParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.location.href = `classroom.html?id=${this.classroomId}`;
      });
    }

    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn && auth.isStudent()) {
      submitBtn.addEventListener('click', () => this.showSubmissionModal());
    }

    const gradeBtn = document.getElementById('gradeBtn');
    if (gradeBtn && auth.isTeacher()) {
      gradeBtn.addEventListener('click', () => this.showGradingPanel());
    }
  }

  /**
   * Render assignment details
   */
  renderAssignmentDetails() {
    const assignment = storage.getAssignmentById(this.assignmentId);
    if (!assignment) {
      window.location.href = 'dashboard.html';
      return;
    }

    // Update header
    document.getElementById('assignmentTitle').textContent = assignment.title;
    document.getElementById('assignmentPoints').textContent = assignment.points;
    document.getElementById('assignmentDueDate').textContent = app.formatDate(assignment.dueDate);

    // Update content
    const contentContainer = document.getElementById('assignmentContent');
    contentContainer.innerHTML = `
      <div class="assignment-details">
        <h3>Instruções</h3>
        <p>${this.escapeHtml(assignment.instructions)}</p>

        <div class="assignment-info">
          <div class="info-item">
            <strong>Data de Entrega:</strong>
            <span>${app.formatDate(assignment.dueDate)}</span>
          </div>
          <div class="info-item">
            <strong>Pontos Totais:</strong>
            <span>${assignment.points}</span>
          </div>
          <div class="info-item">
            <strong>Criado em:</strong>
            <span>${app.formatDate(assignment.createdAt)}</span>
          </div>
        </div>
      </div>
    `;

    if (auth.isStudent()) {
      this.renderStudentView(assignment);
    } else {
      this.renderTeacherView(assignment);
    }
  }

  /**
   * Render student view
   */
  renderStudentView(assignment) {
    const submission = assignment.submissions.find(s => s.studentId === auth.currentUser.id);
    const submissionsContainer = document.getElementById('submissionsContainer');

    if (!submission) {
      submissionsContainer.innerHTML = `
        <div class="submission-section">
          <h3>Sua Entrega</h3>
          <p class="empty-state">Você ainda não entregou esta atividade</p>
          <button id="submitBtn" class="btn btn-primary">Entregar Atividade</button>
        </div>
      `;
      document.getElementById('submitBtn').addEventListener('click', () => this.showSubmissionModal());
    } else {
      submissionsContainer.innerHTML = `
        <div class="submission-section">
          <h3>Sua Entrega</h3>
          <div class="submission-card">
            <div class="submission-status">
              <span class="badge badge-success">✓ Entregue</span>
              <small>${app.formatDateTime(submission.submittedAt)}</small>
            </div>

            ${submission.files ? `
              <div class="submission-files">
                <strong>Arquivos:</strong>
                <ul>
                  ${submission.files.map(file => `
                    <li>📄 ${this.escapeHtml(file)}</li>
                  `).join('')}
                </ul>
              </div>
            ` : ''}

            ${submission.content ? `
              <div class="submission-content">
                <strong>Conteúdo:</strong>
                <p>${this.escapeHtml(submission.content)}</p>
              </div>
            ` : ''}

            ${submission.grade !== undefined ? `
              <div class="submission-grade">
                <h4>Avaliação</h4>
                <div class="grade-display">
                  <span class="grade-value">${submission.grade}</span>
                  <span class="grade-max">/ 100</span>
                </div>
                ${submission.feedback ? `
                  <div class="feedback">
                    <strong>Feedback do Professor:</strong>
                    <p>${this.escapeHtml(submission.feedback)}</p>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            ${!submission.grade ? `
              <button id="submitBtn" class="btn btn-primary">Atualizar Entrega</button>
            ` : ''}
          </div>
        </div>
      `;

      if (!submission.grade) {
        document.getElementById('submitBtn').addEventListener('click', () => this.showSubmissionModal());
      }
    }
  }

  /**
   * Render teacher view
   */
  renderTeacherView(assignment) {
    const submissionsContainer = document.getElementById('submissionsContainer');

    if (assignment.submissions.length === 0) {
      submissionsContainer.innerHTML = `
        <div class="submissions-section">
          <h3>Entregas</h3>
          <p class="empty-state">Nenhum aluno entregou ainda</p>
        </div>
      `;
      return;
    }

    let html = `
      <div class="submissions-section">
        <h3>Entregas (${assignment.submissions.length})</h3>
        <div class="submissions-list">
    `;

    assignment.submissions.forEach(submission => {
      const student = storage.getUserById(submission.studentId);
      const hasGrade = submission.grade !== undefined;

      html += `
        <div class="submission-item" data-student-id="${submission.studentId}">
          <div class="submission-header">
            <img src="${student.avatar}" alt="${student.name}" class="avatar-sm">
            <div class="submission-info">
              <strong>${this.escapeHtml(student.name)}</strong>
              <small>Entregue em ${app.formatDateTime(submission.submittedAt)}</small>
            </div>
            ${hasGrade ? `
              <span class="grade-badge">${submission.grade}</span>
            ` : ''}
          </div>

          ${submission.content ? `
            <div class="submission-preview">
              <p>${this.escapeHtml(submission.content.substring(0, 150))}</p>
            </div>
          ` : ''}

          <div class="submission-actions">
            <button class="btn btn-small btn-primary" data-action="grade">
              ${hasGrade ? 'Editar Nota' : 'Avaliar'}
            </button>
          </div>
        </div>
      `;
    });

    html += '</div></div>';
    submissionsContainer.innerHTML = html;

    // Setup grade buttons
    submissionsContainer.querySelectorAll('[data-action="grade"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const studentId = btn.closest('.submission-item').dataset.studentId;
        this.showGradeModal(studentId);
      });
    });
  }

  /**
   * Show submission modal
   */
  showSubmissionModal() {
    const content = `
      <form id="submissionForm" class="form">
        <div class="form-group">
          <label for="submissionContent">Conteúdo</label>
          <textarea id="submissionContent" placeholder="Sua resposta ou descrição..." rows="5"></textarea>
        </div>
        <div class="form-group">
          <label for="submissionFiles">Arquivos (nomes, separados por vírgula)</label>
          <input type="text" id="submissionFiles" placeholder="Ex: documento.pdf, imagem.png">
          <small>Simule o upload digitando os nomes dos arquivos</small>
        </div>
      </form>
    `;

    notifier.modal('Entregar Atividade', content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Entregar',
        type: 'primary',
        onClick: () => {
          const content = document.getElementById('submissionContent').value.trim();
          const filesInput = document.getElementById('submissionFiles').value.trim();
          const files = filesInput ? filesInput.split(',').map(f => f.trim()) : [];

          if (!content && !files.length) {
            notifier.error('Adicione conteúdo ou arquivos');
            return;
          }

          storage.submitAssignment(this.assignmentId, auth.currentUser.id, {
            content,
            files
          });

          notifier.success('Atividade entregue com sucesso!');
          setTimeout(() => this.renderAssignmentDetails(), 500);
        }
      }
    ]);
  }

  /**
   * Show grade modal
   */
  showGradeModal(studentId) {
    const assignment = storage.getAssignmentById(this.assignmentId);
    const submission = assignment.submissions.find(s => s.studentId === studentId);
    const student = storage.getUserById(studentId);

    const currentGrade = submission.grade || '';
    const currentFeedback = submission.feedback || '';

    const content = `
      <form id="gradeForm" class="form">
        <div class="student-info">
          <img src="${student.avatar}" alt="${student.name}" class="avatar-sm">
          <strong>${this.escapeHtml(student.name)}</strong>
        </div>

        <div class="form-group">
          <label for="gradeValue">Nota (0-100) *</label>
          <input type="number" id="gradeValue" min="0" max="100" value="${currentGrade}" required>
        </div>

        <div class="form-group">
          <label for="gradeFeedback">Feedback</label>
          <textarea id="gradeFeedback" rows="4" placeholder="Seu feedback para o aluno...">${currentFeedback}</textarea>
        </div>

        ${submission.content ? `
          <div class="submission-content-review">
            <strong>Entrega do Aluno:</strong>
            <p>${this.escapeHtml(submission.content)}</p>
          </div>
        ` : ''}
      </form>
    `;

    notifier.modal(`Avaliar - ${student.name}`, content, [
      {
        label: 'Cancelar',
        type: 'secondary',
        onClick: () => {}
      },
      {
        label: 'Salvar Nota',
        type: 'primary',
        onClick: () => {
          const grade = parseInt(document.getElementById('gradeValue').value);
          const feedback = document.getElementById('gradeFeedback').value.trim();

          if (grade === '' || isNaN(grade) || grade < 0 || grade > 100) {
            notifier.error('Digite uma nota válida entre 0 e 100');
            return;
          }

          storage.gradeAssignment(this.assignmentId, studentId, grade, feedback);
          notifier.success('Nota salva com sucesso!');
          setTimeout(() => this.renderAssignmentDetails(), 500);
        }
      }
    ]);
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
  new AssignmentsPageManager();
});
