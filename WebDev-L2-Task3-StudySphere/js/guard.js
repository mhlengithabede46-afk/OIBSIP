window.Guard = {
  requireAuth() {
    const user = Auth.getSession();
    if (!user) {
      window.location.replace('../login.html');
      return null;
    }
    AppState.user = user;
    if (window.Alpine) Alpine.store('auth').refresh();
    return user;
  },
  requireGuest() {
    if (Auth.getSession()) {
      window.location.replace('app/dashboard.html');
      return false;
    }
    return true;
  },
};