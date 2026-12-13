window.dashboardPage = function() {
  return {
    Icons: window.Icons,
    circumference: 2 * Math.PI * 51,
    get firstName() {
      const name = Alpine.store('auth').user?.name || 'Student';
      return name.split(' ')[0];
    },
    get greeting() {
      const h = new Date().getHours();
      if (h < 12) return 'Good morning';
      if (h < 18) return 'Good afternoon';
      return 'Good evening';
    },
    get todayLabel() { return DateUtils.formatLong(new Date()); },
    get summary() {
      const s = Alpine.store('tasks').stats;
      if (s.pending === 0) return 'You have no pending tasks. Enjoy the clear schedule.';
      let msg = 'You have ' + s.pending + ' pending ' + (s.pending === 1 ? 'task' : 'tasks');
      if (s.dueToday > 0) msg += ', ' + s.dueToday + ' due today';
      return msg + '.';
    },
    get upcoming() {
      const tasks = Alpine.store('tasks').items.filter(t => !t.completed && t.dueDate);
      return Tasks.sort(tasks, 'dueAsc').slice(0, 5);
    },
    get recent() {
      return Tasks.sort(Alpine.store('tasks').items, 'createdDesc').slice(0, 4);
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
    init() {
      // Load tasks once Alpine is ready
      this.$watch(() => Alpine.store('auth').user, () => Alpine.store('tasks').load());
      Alpine.store('tasks').load();
    },
  };
};