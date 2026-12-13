window.settingsPage = function() {
  return {
    Icons: window.Icons,
    version: CONFIG.APP_VERSION,
    nameDraft: '',
    deleteOpen: false,
    deletePassword: '',
    deleteError: '',
    deleting: false,
    get email() { return Alpine.store('auth').user?.email || ''; },
    get nameChanged() { return this.nameDraft.trim() !== (Alpine.store('auth').user?.name || ''); },
    init() {
      Alpine.store('tasks').load();
      this.nameDraft = Alpine.store('auth').user?.name || '';
    },
    saveName() {
      const trimmed = this.nameDraft.trim();
      if (trimmed.length < 2) { UI.toast('Name must be at least 2 characters', 'error'); return; }
      try {
        const updated = Auth.updateProfile({ name: trimmed });
        Alpine.store('auth').refresh();
        UI.toast('Profile updated');
      } catch (e) { UI.toast(e.message || 'Could not update profile', 'error'); }
    },
    logout() {
      UI.toast('Signed out successfully', 'info');
      setTimeout(() => Alpine.store('auth').logout(), 300);
    },
    clearAll() {
      if (confirm('Clear all tasks? This cannot be undone.')) {
        Alpine.store('tasks').clearAll();
        UI.toast('All tasks have been cleared', 'info');
      }
    },
    openDeleteModal() {
      this.deletePassword = '';
      this.deleteError = '';
      this.deleteOpen = true;
    },
    async doDelete() {
      this.deleteError = '';
      if (!this.deletePassword) { this.deleteError = 'Please enter your password.'; return; }
      this.deleting = true;
      try {
        await Auth.deleteAccount(this.deletePassword);
        UI.toast('Your account has been deleted', 'info');
        setTimeout(() => window.location.replace('../login.html'), 500);
      } catch (e) {
        this.deleteError = e.message || 'Could not delete account.';
      } finally {
        this.deleting = false;
      }
    },
  };
};