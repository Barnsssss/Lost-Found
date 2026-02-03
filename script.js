document.addEventListener('DOMContentLoaded', () => {
  const btnUser = document.getElementById('btnUser');
  const btnAdmin = document.getElementById('btnAdmin');
  const roleInput = document.getElementById('roleInput');
  const pwd = document.getElementById('password');
  const toggle = document.getElementById('togglePwd');
  const form = document.getElementById('loginForm');
  const roleToggle = document.querySelector('.role-toggle');
  const messageBox = document.getElementById('loginMessage');
  const usernameInput = document.getElementById('username');

  let currentRole = 'user';

  function clearForm() {
    usernameInput.value = '';
    pwd.value = '';
    messageBox.textContent = '';
    messageBox.className = 'login-message';
  }

  function setActiveRole(roleBtn) {
    [btnUser, btnAdmin].forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });

    roleBtn.classList.add('active');
    roleBtn.setAttribute('aria-selected', 'true');

    currentRole = roleBtn === btnAdmin ? 'admin' : 'user';
    roleInput.value = currentRole;

    const index = roleBtn === btnAdmin ? 1 : 0;
    roleToggle.style.setProperty('--active', index.toString());

    clearForm();
    usernameInput.focus();
  }

  btnUser.addEventListener('click', () => setActiveRole(btnUser));
  btnAdmin.addEventListener('click', () => setActiveRole(btnAdmin));
  setActiveRole(btnUser);

  toggle.addEventListener('click', () => {
    const hidden = pwd.type === 'password';
    pwd.type = hidden ? 'text' : 'password';
    toggle.textContent = hidden ? 'Hide' : 'Show';
    toggle.setAttribute('aria-pressed', hidden ? 'true' : 'false');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    messageBox.textContent = '';
    messageBox.className = 'login-message';

    const username = usernameInput.value.trim();
    const password = pwd.value.trim();

    if (!username || !password) {
      messageBox.textContent = 'Please fill in all fields.';
      messageBox.classList.add('error');
      return;
    }

    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    formData.append('role', currentRole);

    fetch('login.php', { method: 'POST', body: formData })
      .then(res => {
        if (!res.ok) {
          return res.text().then(text => {
            const short = text.length > 200 ? text.slice(0, 200) + '...' : text;
            throw new Error(`${res.status} ${res.statusText}: ${short}`);
          });
        }
        return res.json();
      })
      .then(data => {
        messageBox.textContent = data.message || '';
        messageBox.classList.add(data.success ? 'success' : 'error');

        if (data.success && data.redirect) {
          // Redirect to server-protected dashboard
          setTimeout(() => {
            window.location.replace(data.redirect);
          }, 800);
        }
      })
      .catch(err => {
        console.error('Login request failed:', err);
        messageBox.textContent = err.message || 'Server error. Please try again.';
        messageBox.classList.add('error');
      });
  });
});

// New logout function that calls server to destroy session
function logout() {
  fetch('user/logout.php', { method: 'POST' })
    .then(() => {
      // After server session destroyed, redirect to login page
      window.location.replace('login.html');
    })
    .catch(() => {
      // In case of error, still redirect and clear session on server next visit
      window.location.replace('login.html');
    });
}
