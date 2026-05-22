/**
 * Storage Management System
 * Handles all localStorage operations for the application
 */

class StorageManager {
  constructor() {
    this.initializeStorage();
  }

  /**
   * Initialize storage with sample data if empty
   */
  initializeStorage() {
    const keys = ['users', 'classrooms', 'assignments', 'posts', 'notifications', 'settings'];
    
    keys.forEach(key => {
      if (!localStorage.getItem(key)) {
        if (key === 'settings') {
          localStorage.setItem(key, JSON.stringify({
            darkMode: false,
            notifications: true,
            language: 'pt-BR'
          }));
        } else {
          localStorage.setItem(key, JSON.stringify([]));
        }
      }
    });
  }

  /**
   * Load sample data from data file
   */
  async loadSampleData() {
    try {
      const response = await fetch('./data/sample-data.json');
      const data = await response.json();

      // Load users
      if (data.users && data.users.length > 0) {
        const existingUsers = this.getUsers();
        if (existingUsers.length === 0) {
          localStorage.setItem('users', JSON.stringify(data.users));
        }
      }

      // Load classrooms
      if (data.classrooms && data.classrooms.length > 0) {
        const existingClassrooms = this.getClassrooms();
        if (existingClassrooms.length === 0) {
          localStorage.setItem('classrooms', JSON.stringify(data.classrooms));
        }
      }

      // Load assignments
      if (data.assignments && data.assignments.length > 0) {
        const existingAssignments = this.getAssignments();
        if (existingAssignments.length === 0) {
          localStorage.setItem('assignments', JSON.stringify(data.assignments));
        }
      }

      // Load posts
      if (data.posts && data.posts.length > 0) {
        const existingPosts = this.getPosts();
        if (existingPosts.length === 0) {
          localStorage.setItem('posts', JSON.stringify(data.posts));
        }
      }

      // Load notifications
      if (data.notifications && data.notifications.length > 0) {
        const existingNotifications = this.getNotifications();
        if (existingNotifications.length === 0) {
          localStorage.setItem('notifications', JSON.stringify(data.notifications));
        }
      }
    } catch (error) {
      console.warn('Could not load sample data:', error);
    }
  }

  /**
   * Get all users
   */
  getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  /**
   * Get user by ID
   */
  getUserById(id) {
    return this.getUsers().find(user => user.id === id);
  }

  /**
   * Get user by email
   */
  getUserByEmail(email) {
    return this.getUsers().find(user => user.email === email);
  }

  /**
   * Create new user
   */
  createUser(user) {
    const users = this.getUsers();
    const newUser = {
      id: `user_${Date.now()}`,
      ...user,
      createdAt: new Date().toISOString().split('T')[0]
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  }

  /**
   * Update user
   */
  updateUser(id, updates) {
    let users = this.getUsers();
    users = users.map(user => user.id === id ? { ...user, ...updates } : user);
    localStorage.setItem('users', JSON.stringify(users));
    return this.getUserById(id);
  }

  // ===== CLASSROOMS =====

  /**
   * Get all classrooms
   */
  getClassrooms() {
    return JSON.parse(localStorage.getItem('classrooms') || '[]');
  }

  /**
   * Get classroom by ID
   */
  getClassroomById(id) {
    return this.getClassrooms().find(c => c.id === id);
  }

  /**
   * Create new classroom
   */
  createClassroom(classroom) {
    const classrooms = this.getClassrooms();
    const newClassroom = {
      id: `class_${Date.now()}`,
      ...classroom,
      members: [classroom.teacher],
      createdAt: new Date().toISOString().split('T')[0]
    };
    classrooms.push(newClassroom);
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
    return newClassroom;
  }

  /**
   * Update classroom
   */
  updateClassroom(id, updates) {
    let classrooms = this.getClassrooms();
    classrooms = classrooms.map(c => c.id === id ? { ...c, ...updates } : c);
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
    return this.getClassroomById(id);
  }

  /**
   * Delete classroom
   */
  deleteClassroom(id) {
    let classrooms = this.getClassrooms();
    classrooms = classrooms.filter(c => c.id !== id);
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
  }

  /**
   * Get classrooms by teacher
   */
  getClassroomsByTeacher(teacherId) {
    return this.getClassrooms().filter(c => c.teacher === teacherId);
  }

  /**
   * Get classrooms for student
   */
  getStudentClassrooms(studentId) {
    return this.getClassrooms().filter(c => c.members.includes(studentId));
  }

  /**
   * Join classroom
   */
  joinClassroom(classroomId, studentId) {
    let classrooms = this.getClassrooms();
    classrooms = classrooms.map(c => {
      if (c.id === classroomId && !c.members.includes(studentId)) {
        c.members.push(studentId);
      }
      return c;
    });
    localStorage.setItem('classrooms', JSON.stringify(classrooms));
  }

  // ===== ASSIGNMENTS =====

  /**
   * Get all assignments
   */
  getAssignments() {
    return JSON.parse(localStorage.getItem('assignments') || '[]');
  }

  /**
   * Get assignment by ID
   */
  getAssignmentById(id) {
    return this.getAssignments().find(a => a.id === id);
  }

  /**
   * Create new assignment
   */
  createAssignment(assignment) {
    const assignments = this.getAssignments();
    const newAssignment = {
      id: `assign_${Date.now()}`,
      ...assignment,
      submissions: [],
      createdAt: new Date().toISOString()
    };
    assignments.push(newAssignment);
    localStorage.setItem('assignments', JSON.stringify(assignments));
    return newAssignment;
  }

  /**
   * Update assignment
   */
  updateAssignment(id, updates) {
    let assignments = this.getAssignments();
    assignments = assignments.map(a => a.id === id ? { ...a, ...updates } : a);
    localStorage.setItem('assignments', JSON.stringify(assignments));
    return this.getAssignmentById(id);
  }

  /**
   * Get assignments for classroom
   */
  getClassroomAssignments(classroomId) {
    return this.getAssignments().filter(a => a.classroomId === classroomId);
  }

  /**
   * Submit assignment
   */
  submitAssignment(assignmentId, studentId, submission) {
    let assignments = this.getAssignments();
    assignments = assignments.map(a => {
      if (a.id === assignmentId) {
        const existingSubmission = a.submissions.find(s => s.studentId === studentId);
        if (existingSubmission) {
          existingSubmission.submittedAt = new Date().toISOString();
          existingSubmission.files = submission.files;
          existingSubmission.content = submission.content;
        } else {
          a.submissions.push({
            studentId,
            submittedAt: new Date().toISOString(),
            ...submission
          });
        }
      }
      return a;
    });
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }

  /**
   * Grade assignment
   */
  gradeAssignment(assignmentId, studentId, grade, feedback) {
    let assignments = this.getAssignments();
    assignments = assignments.map(a => {
      if (a.id === assignmentId) {
        const submission = a.submissions.find(s => s.studentId === studentId);
        if (submission) {
          submission.grade = grade;
          submission.feedback = feedback;
          submission.gradedAt = new Date().toISOString();
        }
      }
      return a;
    });
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }

  // ===== POSTS =====

  /**
   * Get all posts
   */
  getPosts() {
    return JSON.parse(localStorage.getItem('posts') || '[]');
  }

  /**
   * Get post by ID
   */
  getPostById(id) {
    return this.getPosts().find(p => p.id === id);
  }

  /**
   * Create new post
   */
  createPost(post) {
    const posts = this.getPosts();
    const newPost = {
      id: `post_${Date.now()}`,
      ...post,
      comments: [],
      reactions: {},
      createdAt: new Date().toISOString()
    };
    posts.push(newPost);
    localStorage.setItem('posts', JSON.stringify(posts));
    return newPost;
  }

  /**
   * Get posts for classroom
   */
  getClassroomPosts(classroomId) {
    return this.getPosts()
      .filter(p => p.classroomId === classroomId)
      .sort((a, b) => {
        // Pinned posts first
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        // Then by date (newest first)
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }

  /**
   * Add comment to post
   */
  addComment(postId, comment) {
    let posts = this.getPosts();
    posts = posts.map(p => {
      if (p.id === postId) {
        p.comments.push({
          id: `comment_${Date.now()}`,
          ...comment,
          createdAt: new Date().toISOString()
        });
      }
      return p;
    });
    localStorage.setItem('posts', JSON.stringify(posts));
  }

  /**
   * Add reaction to post
   */
  addReaction(postId, emoji) {
    let posts = this.getPosts();
    posts = posts.map(p => {
      if (p.id === postId) {
        p.reactions[emoji] = (p.reactions[emoji] || 0) + 1;
      }
      return p;
    });
    localStorage.setItem('posts', JSON.stringify(posts));
  }

  /**
   * Pin/unpin post
   */
  togglePin(postId) {
    let posts = this.getPosts();
    posts = posts.map(p => {
      if (p.id === postId) {
        p.isPinned = !p.isPinned;
      }
      return p;
    });
    localStorage.setItem('posts', JSON.stringify(posts));
  }

  // ===== NOTIFICATIONS =====

  /**
   * Get notifications for user
   */
  getNotifications(userId) {
    return JSON.parse(localStorage.getItem('notifications') || '[]')
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  /**
   * Create notification
   */
  createNotification(notification) {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    const newNotification = {
      id: `notif_${Date.now()}`,
      ...notification,
      read: false,
      createdAt: new Date().toISOString()
    };
    notifications.push(newNotification);
    localStorage.setItem('notifications', JSON.stringify(notifications));
    return newNotification;
  }

  /**
   * Mark notification as read
   */
  markNotificationAsRead(notificationId) {
    let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications = notifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }

  /**
   * Mark all notifications as read for user
   */
  markAllNotificationsAsRead(userId) {
    let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications = notifications.map(n =>
      n.userId === userId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }

  /**
   * Get unread notification count
   */
  getUnreadCount(userId) {
    return this.getNotifications(userId).filter(n => !n.read).length;
  }

  // ===== SETTINGS =====

  /**
   * Get settings
   */
  getSettings() {
    const settings = localStorage.getItem('settings');
    if (!settings) {
      const defaultSettings = {
        darkMode: false,
        notifications: true,
        language: 'pt-BR'
      };
      localStorage.setItem('settings', JSON.stringify(defaultSettings));
      return defaultSettings;
    }
    return JSON.parse(settings);
  }

  /**
   * Update settings
   */
  updateSettings(updates) {
    const settings = this.getSettings();
    const updated = { ...settings, ...updates };
    localStorage.setItem('settings', JSON.stringify(updated));
    return updated;
  }
}

// Create global instance
const storage = new StorageManager();
