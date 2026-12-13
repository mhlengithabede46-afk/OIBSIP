function navLink(active, id, href, label, icon, badgeKey) {
  const isActive = active === id ? ' is-active' : '';
  const badge = badgeKey ? `
    <template x-if="$store.tasks.stats.${badgeKey} > 0">
      <span class="nav-badge" x-text="$store.tasks.stats.${badgeKey}"></span>
    </template>
  ` : '';
  return `<a href="${href}" class="nav-link${isActive}">${Icons[icon]}<span>${label}</span>${badge}</a>`;
}

function renderShell(active) {
  const titles = { dashboard: 'Dashboard', tasks: 'My Tasks', pending: 'Pending Tasks', completed: 'Completed Tasks', calendar: 'Calendar', settings: 'Settings' };
  return `
    <aside class="sidebar" :class="{ 'is-open': $store.ui.mobileOpen }">
      <div class="sidebar-brand">
        <div class="brand-logo">${Icons.graduationCap}</div>
        <div>
          <p class="brand-name">StudySphere</p>
          <p class="brand-tagline">Student planner</p>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${navLink(active, 'dashboard', 'dashboard.html', 'Dashboard', 'home')}
        ${navLink(active, 'tasks', 'tasks.html', 'My Tasks', 'list')}
        ${navLink(active, 'pending', 'pending.html', 'Pending Tasks', 'clock', 'pending')}
        ${navLink(active, 'completed', 'completed.html', 'Completed Tasks', 'check', 'completed')}
        ${navLink(active, 'calendar', 'calendar.html', 'Calendar', 'calendar')}
        ${navLink(active, 'settings', 'settings.html', 'Settings', 'settings')}
      </nav>
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar" x-text="$store.auth.initials"></div>
          <div class="user-info">
            <p class="user-name" x-text="$store.auth.user?.name || 'Student'"></p>
            <p class="user-email" x-text="$store.auth.user?.email || ''"></p>
          </div>
          <button class="icon-btn" @click="$store.auth.logout()" title="Sign out" aria-label="Sign out">${Icons.logOut}</button>
        </div>
      </div>
    </aside>
    <div class="sidebar-overlay" x-show="$store.ui.mobileOpen" @click="$store.ui.mobileOpen = false" x-cloak></div>
    <header class="topbar">
      <button class="menu-btn" @click="$store.ui.mobileOpen = true" aria-label="Open navigation">${Icons.menu}</button>
      <h1 class="page-title">${titles[active] || 'StudySphere'}</h1>
      <div class="search-wrap">
        ${Icons.search}
        <input type="search" placeholder="Search tasks..." x-model="$store.ui.search" aria-label="Search tasks">
      </div>
      <div class="topbar-actions">
        <div class="notif-wrap" x-data="{ open: false }" @click.outside="open = false">
          <button class="icon-btn" @click="open = !open" :aria-label="'Notifications (' + $store.tasks.alertCount + ')'">
            ${Icons.bell}
            <template x-if="$store.tasks.alertCount > 0">
              <span class="notif-badge" x-text="$store.tasks.alertCount > 9 ? '9+' : $store.tasks.alertCount"></span>
            </template>
          </button>
          <div class="notif-panel" x-show="open" x-cloak>
            <div class="notif-header">
              <p class="notif-title">Reminders</p>
              <p class="notif-subtitle">Overdue and due-today tasks</p>
            </div>
            <div class="notif-list">
              <template x-if="$store.tasks.alertCount === 0">
                <p class="notif-empty">You are all caught up.</p>
              </template>
              <template x-for="task in $store.tasks.overdueItems" :key="'o-' + task.id">
                <a href="tasks.html" class="notif-item">
                  <span class="notif-item-icon overdue">${Icons.alertTriangle}</span>
                  <div class="notif-item-body">
                    <p class="notif-item-title" x-text="task.title"></p>
                    <p class="notif-item-meta overdue" x-text="'Was due ' + (task.dueDate || '')"></p>
                  </div>
                </a>
              </template>
              <template x-for="task in $store.tasks.dueTodayItems" :key="'t-' + task.id">
                <a href="tasks.html" class="notif-item">
                  <span class="notif-item-icon today">${Icons.clock}</span>
                  <div class="notif-item-body">
                    <p class="notif-item-title" x-text="task.title"></p>
                    <p class="notif-item-meta today">Due today</p>
                  </div>
                </a>
              </template>
            </div>
          </div>
        </div>
        <button class="icon-btn" @click="$store.theme.toggle()" :aria-label="$store.theme.isDark ? 'Switch to light mode' : 'Switch to dark mode'">
          <span x-show="!$store.theme.isDark">${Icons.moon}</span>
          <span x-show="$store.theme.isDark" x-cloak>${Icons.sun}</span>
        </button>
        <a href="settings.html" class="avatar-btn" aria-label="Profile" x-text="$store.auth.initials"></a>
        <button class="btn btn-primary btn-sm" @click="$store.ui.openTaskForm()">
          ${Icons.plus}<span class="hide-sm">Add Task</span>
        </button>
      </div>
    </header>
    <div id="task-form-modal">${renderTaskFormModal()}</div>
  `;
}

function renderTaskFormModal() {
  return `
    <div class="modal-overlay" x-show="$store.ui.taskFormOpen" @click.self="$store.ui.closeTaskForm()" x-cloak>
      <div class="modal" role="dialog" aria-modal="true" @click.stop>
        <div class="modal-header">
          <div>
            <h2 class="modal-title" x-text="$store.ui.taskFormTask ? 'Edit task' : 'Create a new task'"></h2>
            <p class="modal-desc" x-text="$store.ui.taskFormTask ? 'Update the details of this task.' : 'Add an academic or personal task to your planner.'"></p>
          </div>
          <button class="icon-btn" @click="$store.ui.closeTaskForm()" aria-label="Close">${Icons.x}</button>
        </div>
        <form @submit.prevent="$store.ui.saveTask()">
          <div class="modal-body" style="display:flex;flex-direction:column;gap:16px;">
            <div>
              <label class="label" for="task-title">Task title *</label>
              <input id="task-title" class="input" :class="{ 'has-error': $store.ui.taskErrors.title }" type="text" x-model="$store.ui.taskDraft.title" placeholder="e.g. Finish database assignment">
              <template x-if="$store.ui.taskErrors.title"><p class="error-text" x-text="$store.ui.taskErrors.title"></p></template>
            </div>
            <div>
              <label class="label" for="task-desc">Description</label>
              <textarea id="task-desc" class="input" rows="3" x-model="$store.ui.taskDraft.description" placeholder="Optional notes, requirements or reminders..."></textarea>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
              <div>
                <label class="label" for="task-cat">Category</label>
                <select id="task-cat" class="input" x-model="$store.ui.taskDraft.category">
                  <template x-for="c in ['Assignment','Examination','Project','Study Session','Research','Personal','Other']"><option :value="c" x-text="c"></option></template>
                </select>
              </div>
              <div>
                <label class="label" for="task-prio">Priority</label>
                <select id="task-prio" class="input" x-model="$store.ui.taskDraft.priority">
                  <template x-for="p in ['High','Medium','Low']"><option :value="p" x-text="p"></option></template>
                </select>
              </div>
            </div>
            <div>
              <label class="label" for="task-due">Due date</label>
              <input id="task-due" class="input" type="date" x-model="$store.ui.taskDraft.dueDate">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="$store.ui.closeTaskForm()">Cancel</button>
            <button type="submit" class="btn btn-primary" x-text="$store.ui.taskFormTask ? 'Save changes' : 'Save task'"></button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.mountShell = function(active) {
  const container = document.getElementById('shell');
  if (!container) return;
  container.innerHTML = renderShell(active);
};