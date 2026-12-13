(function() {
  const features = [
    { icon: 'list', title: 'Task management', text: 'Create, edit, complete and re-open tasks in seconds.' },
    { icon: 'layoutDashboard', title: 'Smart dashboard', text: 'Live counts of pending, completed and overdue work.' },
    { icon: 'filter', title: 'Categories & priorities', text: 'Tag assignments, exams and projects with priority levels.' },
    { icon: 'calendar', title: 'Calendar view', text: 'See every deadline on a real month calendar.' },
    { icon: 'search', title: 'Search & filters', text: 'Find any task instantly by title, category, priority or status.' },
    { icon: 'moon', title: 'Dark mode', text: 'A calm, focused interface that is easy on the eyes at night.' },
  ];
  const steps = [
    { n: '01', title: 'Create your account', text: 'Sign up in seconds — no credit card, no setup.' },
    { n: '02', title: 'Add your tasks', text: 'Capture assignments, exams and study sessions as they come.' },
    { n: '03', title: 'Stay on top', text: 'Track progress from the dashboard and never miss a deadline.' },
  ];
  document.getElementById('landing-logo').innerHTML = Icons.graduationCap;
  document.getElementById('hero-badge').innerHTML = Icons.sparkles + ' Built for students, by a student';
  document.getElementById('trust-1').innerHTML = Icons.check + ' No credit card';
  document.getElementById('trust-2').innerHTML = Icons.shield + ' Stored on your device';
  document.getElementById('trust-3').innerHTML = Icons.star + ' Free forever';
  document.getElementById('features-grid').innerHTML = features.map(f => `
    <div class="feature-card">
      <div class="feature-icon">${Icons[f.icon]}</div>
      <h3 class="feature-title">${f.title}</h3>
      <p class="feature-text">${f.text}</p>
    </div>
  `).join('');
  document.getElementById('steps-grid').innerHTML = steps.map(s => `
    <div class="step-card">
      <span class="step-num">${s.n}</span>
      <div>
        <p class="step-title">${s.title}</p>
        <p class="step-text">${s.text}</p>
      </div>
    </div>
  `).join('');
  document.getElementById('year').textContent = new Date().getFullYear();
})();