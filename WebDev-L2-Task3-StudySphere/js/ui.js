window.UI = {
  toast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const icons = { success: '✓', error: '!', info: 'i' };
    const el = document.createElement('div');
    el.className = 'toast toast-' + type;
    el.setAttribute('role', 'status');
    const iconSpan = document.createElement('span');
    iconSpan.className = 'toast-icon';
    iconSpan.textContent = icons[type] || icons.info;
    const msgSpan = document.createElement('span');
    msgSpan.className = 'toast-message';
    msgSpan.textContent = message;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss');
    closeBtn.textContent = '×';
    el.appendChild(iconSpan); el.appendChild(msgSpan); el.appendChild(closeBtn);
    container.appendChild(el);
    const remove = () => {
      el.classList.add('toast-leaving');
      setTimeout(() => el.remove(), 200);
    };
    closeBtn.addEventListener('click', remove);
    setTimeout(remove, 3200);
  },
};