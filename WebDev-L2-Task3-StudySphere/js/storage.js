window.Storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      console.warn('[StudySphere] Storage read failed:', key, e);
      return fallback;
    }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { console.warn('[StudySphere] Storage write failed:', key, e); return false; }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  },
};