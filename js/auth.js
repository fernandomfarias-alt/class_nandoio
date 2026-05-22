/**
 * Authentication System
 * Handles login, register, and user session management
 */

class AuthManager {
  constructor() {
    this.currentUser = this.getCurrentUser();
  }

  /**
   * Register new user
   */
  register(email, password, name, role) {
    // Validation
    if (!email || !password || !name || !role) {
      throw new Error('Todos os campos são obrigatórios');
    }

    if (!this.isValidEmail(email)) {
      throw new Error('Email inválido');
    }

    if (password.length < 6) {
      throw new Error('Senha deve ter pelo menos 6 caracteres');
    }

    if (storage.getUserByEmail(email)) {
      throw new Error('Email já registrado');
    }

    // Create user
    const user = storage.createUser({
      email,
      password, // In real app, this would be hashed
      name,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      bio: ''
    });

    // Set session
    this.setCurrentUser(user.id);
    this.currentUser = user;

    return user;
  }

  /**
   * Login user
   */
  login(email, password) {
    if (!email || !password) {
      throw new Error('Email e senha são obrigatórios');
    }

    const user = storage.getUserByEmail(email);

    if (!user) {
      throw new Error('Email não encontrado');
    }

    if (user.password !== password) {
      throw new Error('Senha incorreta');
    }

    // Set session
    this.setCurrentUser(user.id);
    this.currentUser = user;

    return user;
  }

  /**
   * Logout user
   */
  logout() {
    sessionStorage.removeItem('currentUserId');
    this.currentUser = null;
    window.location.href = 'index.html';
  }

  /**
   * Set current user session
   */
  setCurrentUser(userId) {
    sessionStorage.setItem('currentUserId', userId);
  }

  /**
   * Get current user from session
   */
  getCurrentUser() {
    const userId = sessionStorage.getItem('currentUserId');
    if (userId) {
      return storage.getUserById(userId);
    }
    return null;
  }

  /**
   * Check if user is logged in
   */
  isLoggedIn() {
    return this.currentUser !== null && this.currentUser !== undefined;
  }

  /**
   * Check if user is teacher
   */
  isTeacher() {
    return this.currentUser && this.currentUser.role === 'teacher';
  }

  /**
   * Check if user is student
   */
  isStudent() {
    return this.currentUser && this.currentUser.role === 'student';
  }

  /**
   * Validate email format
   */
  isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  /**
   * Update current user profile
   */
  updateProfile(updates) {
    const updated = storage.updateUser(this.currentUser.id, updates);
    this.currentUser = updated;
    return updated;
  }
}

// Create global instance
const auth = new AuthManager();
