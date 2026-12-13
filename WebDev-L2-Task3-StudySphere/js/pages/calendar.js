window.calendarPage = function() {
  const now = new Date();
  return {
    Icons: window.Icons,
    weekdays: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    cursor: new Date(now.getFullYear(), now.getMonth(), 1),
    selectedDate: DateUtils.todayISO(),
    get monthLabel() { return DateUtils.formatMonthYear(this.cursor); },
    get cells() {
      const year = this.cursor.getFullYear();
      const month = this.cursor.getMonth();
      const first = new Date(year, month, 1);
      const start = new Date(year, month, 1 - first.getDay());
      const items = Alpine.store('tasks').items;
      const out = [];
      for (let i = 0; i < 42; i++) {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const iso = DateUtils.iso(d);
        out.push({
          iso,
          dayNumber: d.getDate(),
          inMonth: d.getMonth() === month,
          tasks: items.filter(t => t.dueDate === iso),
        });
      }
      return out;
    },
    get selectedTasks() {
      return Alpine.store('tasks').items.filter(t => t.dueDate === this.selectedDate);
    },
    get selectedDateLabel() {
      const d = DateUtils.toLocalDate(this.selectedDate);
      return d ? DateUtils.formatLong(d) : '';
    },
    isToday(iso) { return iso === DateUtils.todayISO(); },
    prevMonth() { this.cursor = new Date(this.cursor.getFullYear(), this.cursor.getMonth() - 1, 1); },
    nextMonth() { this.cursor = new Date(this.cursor.getFullYear(), this.cursor.getMonth() + 1, 1); },
    goToday() { this.cursor = new Date(now.getFullYear(), now.getMonth(), 1); this.selectedDate = DateUtils.todayISO(); },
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