window.Tasks = {
  key(userId) { return CONFIG.TASKS_PREFIX + '.' + userId; },

  load(userId) {
    if (!userId) return [];
    const raw = Storage.get(this.key(userId), []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(t => t && typeof t === 'object' && t.id && typeof t.title === 'string');
  },
  save(userId, tasks) {
    if (!userId) return;
    Storage.set(this.key(userId), tasks);
  },

  create(data) {
    return {
      id: Auth.generateId(),
      title: (data.title || '').trim(),
      description: (data.description || '').trim(),
      category: data.category || 'Other',
      priority: data.priority || 'Medium',
      dueDate: data.dueDate || '',
      createdAt: new Date().toISOString(),
      updatedAt: null,
      completed: false,
      completedAt: null,
    };
  },

  isOverdue(task) {
    return !!(!task.completed && task.dueDate && task.dueDate < DateUtils.todayISO());
  },
  isDueToday(task) {
    return !!(!task.completed && task.dueDate === DateUtils.todayISO());
  },

  stats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(this.isOverdue).length;
    const dueToday = tasks.filter(this.isDueToday).length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, overdue, dueToday, completionRate };
  },

  filter(tasks, { search = '', category = 'all', priority = 'all', status = 'all' }) {
    const q = String(search || '').trim().toLowerCase();
    return tasks.filter(t => {
      if (q) {
        const hay = (t.title + ' ' + (t.description || '')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== 'all' && t.category !== category) return false;
      if (priority !== 'all' && t.priority !== priority) return false;
      if (status === 'pending' && t.completed) return false;
      if (status === 'completed' && !t.completed) return false;
      if (status === 'overdue' && !this.isOverdue(t)) return false;
      return true;
    });
  },

  sort(tasks, sortBy) {
    const list = [...tasks];
    const byDue = (a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31');
    switch (sortBy) {
      case 'dueDesc': list.sort((a, b) => byDue(b, a)); break;
      case 'createdDesc': list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')); break;
      case 'createdAsc': list.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '')); break;
      case 'priority': list.sort((a, b) => (CONFIG.PRIORITY_ORDER[a.priority] ?? 9) - (CONFIG.PRIORITY_ORDER[b.priority] ?? 9) || byDue(a, b)); break;
      case 'title': list.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: list.sort(byDue);
    }
    return list;
  },
};