(function() {
  Guard.requireGuest();
  document.getElementById('mobile-brand').innerHTML = Icons.graduationCap + ' StudySphere';
  document.getElementById('auth-brand').innerHTML = `
    <a href="index.html">${Icons.graduationCap} StudySphere</a>
    <div>
      <h2>Turn your task list into real progress.</h2>
      <p>Join StudySphere and take control of every deadline this semester.</p>
      <ul>
        <li>${Icons.check} Free forever — no credit card required</li>
        <li>${Icons.check} Tasks saved on your device</li>
        <li>${Icons.check} Multiple accounts supported</li>
      </ul>
    </div>
    <small>A student project built with HTML, CSS, JavaScript and Alpine.js.</small>
  `;
})();

window.registerPage = function() {
  return {
    form: { name: '', email: '', password: '', confirm: '' },
    errors: {},
    error: '',
    submitting: false,
    showPw: false,
    Icons: window.Icons,
    async submit() {
      this.error = '';
      const next = {};
      const name = (this.form.name || '').trim();
      const email = (this.form.email || '').trim();
      if (!name) next.name = 'Please enter your name.';
      else if (name.length < 2) next.name = 'At least 2 characters.';
      if (!email) next.email = 'Please enter your email.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.';
      if (!this.form.password) next.password = 'Please choose a password.';
      else if (this.form.password.length < 8) next.password = 'Use at least 8 characters.';
      if (!this.form.confirm) next.confirm = 'Please confirm your password.';
      else if (this.form.confirm !== this.form.password) next.confirm = 'Passwords do not match.';
      this.errors = next;
      if (Object.keys(next).length > 0) return;

      this.submitting = true;
      try {
        const user = await Auth.register({ name, email, password: this.form.password });
        UI.toast('Welcome to StudySphere, ' + user.name.split(' ')[0] + '!');
        window.location.replace('app/dashboard.html');
      } catch (e) {
        this.error = e.message || 'Could not create account.';
      } finally {
        this.submitting = false;
      }
    },
  };
};