(function() {
  Guard.requireGuest();
  document.getElementById('mobile-brand').innerHTML = Icons.graduationCap + ' StudySphere';
  document.getElementById('auth-brand').innerHTML = `
    <a href="index.html">${Icons.graduationCap} StudySphere</a>
    <div>
      <h2>The calm, organised way to run your semester.</h2>
      <p>Plan every assignment, exam and study session — then watch your progress grow.</p>
      <ul>
        <li>${Icons.check} Organise assignments, exams and projects</li>
        <li>${Icons.check} See what is due today and overdue</li>
        <li>${Icons.check} Plan ahead with a real month calendar</li>
      </ul>
    </div>
    <small>A student project built with HTML, CSS, JavaScript and Alpine.js.</small>
  `;
})();

window.loginPage = function() {
  return {
    form: { email: '', password: '' },
    errors: {},
    error: '',
    submitting: false,
    showPw: false,
    Icons: window.Icons,
    async submit() {
      this.error = '';
      const next = {};
      const email = (this.form.email || '').trim();
      if (!email) next.email = 'Please enter your email.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.';
      if (!this.form.password) next.password = 'Please enter your password.';
      this.errors = next;
      if (Object.keys(next).length > 0) return;

      this.submitting = true;
      try {
        const user = await Auth.login({ email, password: this.form.password });
        UI.toast('Welcome back, ' + user.name.split(' ')[0] + '!');
        window.location.replace('app/dashboard.html');
      } catch (e) {
        this.error = e.message || 'Sign in failed.';
      } finally {
        this.submitting = false;
      }
    },
  };
};