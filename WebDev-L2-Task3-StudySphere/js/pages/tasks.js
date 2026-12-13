window.tasksPage = function(mode) {
  return {
    mode,
    Icons: window.Icons,
    categories: CONFIG.CATEGORIES,
    priorities: CONFIG.PRIORITIES,
    filters: { category: 'all', priority: 'all', status: 'all', sort: 'dueAsc' },
    get scoped() {
      const items = Alpine.store('tasks').items;
      if (mode === 'pending') return items.filter(t => !t.completed);
      if (mode === 'completed') return items.filter(t => t.completed);
      return items;
    },
    get visible() {
      const lockedStatus = mode === 'pending' ? 'pending' : mode === 'completed' ? 'completed' : this.filters.status;
      const filtered = Tasks.filter(this.scoped, {
        search: Alpine.store('ui').search,
        category: this.filters.category,
        priority: this.filters.priority,
        status: lockedStatus,
      });
      return Tasks.sort(filtered, this.filters.sort);
    },
    reset() {
      this.filters = { category: 'all', priority: 'all', status: 'all', sort: 'dueAsc' };
      Alpine.store('ui').search = '';
    },
    isOverdue(task) { return Tasks.isOverdue(task); },
    formatDue(task) { return task.dueDate ? DateUtils.format(task.dueDate) : 'No due date'; },
    toggle(task) { Alpine.store('ui').toggleTask(task.id, task.completed); },
    edit(task) { Alpine.store('ui').openTaskForm(task); },
    del(task) {
      if (confirm('Delete "' + task.title + '"?')) {
        Alpine.store('tasks').remove(task.id);
        UI.toast('Task deleted', 'info');
      }
    },
    init() { Alpine.store('tasks').load(); },
  };
};