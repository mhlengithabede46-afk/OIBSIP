window.DateUtils = {
  todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  },
  toLocalDate(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return null;
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(n => Number.isNaN(n))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  },
  iso(d) {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  },
  format(isoDate, options) {
    const d = this.toLocalDate(isoDate);
    if (!d) return '';
    return new Intl.DateTimeFormat('en-GB', options || { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
  },
  formatLong(date) {
    return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date || new Date());
  },
  formatMonthYear(date) {
    return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(date);
  },
  diffInDays(fromISO, toISO) {
    const from = this.toLocalDate(fromISO);
    const to = this.toLocalDate(toISO);
    if (!from || !to) return null;
    return Math.round((to - from) / (24 * 60 * 60 * 1000));
  },
  relativeDue(isoDate) {
    if (!isoDate) return { text: 'No due date', tone: 'muted' };
    const diff = this.diffInDays(this.todayISO(), isoDate);
    if (diff === null) return { text: 'Invalid date', tone: 'muted' };
    if (diff === 0) return { text: 'Due today', tone: 'warning' };
    if (diff === 1) return { text: 'Due tomorrow', tone: 'default' };
    if (diff === -1) return { text: '1 day overdue', tone: 'danger' };
    if (diff < -1) return { text: Math.abs(diff) + ' days overdue', tone: 'danger' };
    return { text: 'Due in ' + diff + ' days', tone: 'default' };
  },
};