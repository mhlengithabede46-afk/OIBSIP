window.Auth = {
  MIN_PASSWORD_LENGTH: 8,

  readUsers() {
    const raw = Storage.get(CONFIG.USERS_KEY, []);
    return Array.isArray(raw) ? raw.filter(u => u && typeof u === 'object' && u.id && u.email && u.passwordHash) : [];
  },
  writeUsers(users) { Storage.set(CONFIG.USERS_KEY, users); },

  getSession() {
    const session = Storage.get(CONFIG.SESSION_KEY, null);
    if (!session || !session.userId) return null;
    const user = this.readUsers().find(u => u.id === session.userId);
    return user ? { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } : null;
  },
  saveSession(userId) { Storage.set(CONFIG.SESSION_KEY, { userId }); },
  clearSession() { Storage.remove(CONFIG.SESSION_KEY); },

  async hash(password, salt) {
    const input = salt + ':' + password;
    if (window.crypto && crypto.subtle) {
      try {
        const data = new TextEncoder().encode(input);
        const buffer = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {}
    }
    let h = 5381;
    for (let i = 0; i < input.length; i++) h = ((h << 5) + h) ^ input.charCodeAt(i);
    return 'fb-' + (h >>> 0).toString(16).padStart(8, '0');
  },
  generateSalt() {
    const bytes = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  },
  generateId() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(16).slice(2);
  },

  async register({ name, email, password }) {
    name = String(name || '').trim();
    email = String(email || '').trim().toLowerCase();
    if (name.length < 2) throw new Error('Name must be at least 2 characters.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email.');
    if (String(password || '').length < this.MIN_PASSWORD_LENGTH) throw new Error('Password must be at least ' + this.MIN_PASSWORD_LENGTH + ' characters.');
    if (this.readUsers().some(u => u.email === email)) throw new Error('An account with this email already exists.');

    const salt = this.generateSalt();
    const passwordHash = await this.hash(password, salt);
    const user = { id: this.generateId(), name, email, passwordHash, salt, createdAt: new Date().toISOString() };
    const users = this.readUsers();
    users.push(user);
    this.writeUsers(users);
    this.saveSession(user.id);
    return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
  },

  async login({ email, password }) {
    email = String(email || '').trim().toLowerCase();
    const user = this.readUsers().find(u => u.email === email);
    if (!user) throw new Error('No account found with that email.');
    const hash = await this.hash(password, user.salt);
    if (hash !== user.passwordHash) throw new Error('Incorrect password.');
    this.saveSession(user.id);
    return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
  },

  logout() { this.clearSession(); },

  async deleteAccount(password) {
    const current = this.getSession();
    if (!current) throw new Error('Not signed in.');
    const users = this.readUsers();
    const user = users.find(u => u.id === current.id);
    if (!user) throw new Error('Account not found.');
    const hash = await this.hash(password, user.salt);
    if (hash !== user.passwordHash) throw new Error('Incorrect password.');
    this.writeUsers(users.filter(u => u.id !== current.id));
    Storage.remove(CONFIG.TASKS_PREFIX + '.' + current.id);
    this.clearSession();
  },

  updateProfile({ name }) {
    const current = this.getSession();
    if (!current) throw new Error('Not signed in.');
    const users = this.readUsers();
    const idx = users.findIndex(u => u.id === current.id);
    if (idx === -1) throw new Error('Account not found.');
    users[idx].name = name;
    this.writeUsers(users);
    return { ...current, name };
  },
};