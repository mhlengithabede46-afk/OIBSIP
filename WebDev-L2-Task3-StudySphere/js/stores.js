document.addEventListener('alpine:init', () => {
  Alpine.store('theme', {
    isDark: document.documentElement.classList.contains('dark'),
    toggle() {
      this.isDark = !this.isDark;
      Storage.set(CONFIG.THEME_KEY, this.isDark ? 'dark' : 'light');
      Theme.apply(this.isDark ? 'dark' : 'light');
    },
    set(theme) {
      this.isDark = theme === 'dark';
      Storage.set(CONFIG.THEME_KEY, theme);
      Theme.apply(theme);
    },
  });

  Alpine.store('auth', {
    user: Auth.getSession(),
    get initials() {
      const name = this.user?.name;
      if (!name) return 'S';
      const parts = name.split(' ').filter(Boolean);
      if (parts.length === 0) return 'S';
      if (parts.length === 1) return parts[0][0].toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    },
    logout() {
      Auth.logout();
      this.user = null;
      window.location.replace('../login.html');
    },
    refresh() { this.user = Auth.getSession(); },
  });

  Alpine.store('tasks', {
    items: [],
    load() {
      const user = Auth.getSession();
      this.items = user ? Tasks.load(user.id) : [];
    },
    persist() {
      const user = Auth.getSession();
      if (user) Tasks.save(user.id, this.items);
    },
    get stats() { return Tasks.stats(this.items); },
    get overdueItems() { return this.items.filter(Tasks.isOverdue); },
    get dueTodayItems() { return this.items.filter(Tasks.isDueToday); },
    get alertCount() { return this.overdueItems.length + this.dueTodayItems.length; },
    add(data) {
      const task = Tasks.create(data);
      this.items = [task, ...this.items];
      this.persist();
      return task;
    },
    update(id, data) {
      this.items = this.items.map(t => t.id === id ? {
        ...t, ...data,
        title: (data.title ?? t.title).trim(),
        description: (data.description ?? t.description).trim(),
        updatedAt: new Date().toISOString(),
      } : t);
      this.persist();
    },
    remove(id) {
      this.items = this.items.filter(t => t.id !== id);
      this.persist();
    },
    toggle(id) {
      this.items = this.items.map(t => {
        if (t.id !== id) return t;
        const completed = !t.completed;
        return { ...t, completed, completedAt: completed ? new Date().toISOString() : null, updatedAt: new Date().toISOString() };
      });
      this.persist();
    },
    clearAll() {
      this.items = [];
      this.persist();
    },
  });

  Alpine.store('ui', {
    mobileOpen: false,
    search: '',
    taskFormOpen: false,
    taskFormTask: null,
    taskDraft: { title: '', description: '', category: 'Assignment', priority: 'Medium', dueDate: '' },
    taskErrors: {},
    openTaskForm(task = null) {
      this.taskFormTask = task;
      this.taskDraft = task ? {
        title: task.title, description: task.description || '',
        category: task.category, priority: task.priority, dueDate: task.dueDate || '',
      } : {
        title: '', description: '', category: 'Assignment', priority: 'Medium', dueDate: DateUtils.todayISO(),
      };
      this.taskErrors = {};
      this.taskFormOpen = true;
    },
    closeTaskForm() {
      this.taskFormOpen = false;
      this.taskFormTask = null;
    },
    saveTask() {
      const errors = {};
      const title = (this.taskDraft.title || '').trim();
      if (!title) errors.title = 'Please enter a task title.';
      else if (title.length < 3) errors.title = 'The title must be at least 3 characters long.';
      if (this.taskDraft.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(this.taskDraft.dueDate)) errors.dueDate = 'Please choose a valid date.';
      this.taskErrors = errors;
      if (Object.keys(errors).length > 0) return;

      if (this.taskFormTask) {
        Alpine.store('tasks').update(this.taskFormTask.id, this.taskDraft);
        UI.toast('Task updated successfully');
      } else {
        Alpine.store('tasks').add(this.taskDraft);
        UI.toast('Task created successfully');
      }
      this.closeTaskForm();
    },
    toggleTask(id, completed) {
      Alpine.store('tasks').toggle(id);
      UI.toast(completed ? 'Task moved back to pending' : 'Task marked as completed');
    },
  });
});