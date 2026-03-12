const AUTH_ENDPOINT = '../apis/auth.php';

async function getCurrentSession() {
  const response = await fetch(AUTH_ENDPOINT, {
    method: 'GET',
    credentials: 'include',
  });

  return response.json();
}

async function logout() {
  await fetch(AUTH_ENDPOINT, {
    method: 'DELETE',
    credentials: 'include',
  });
}

function mountAdminUser(user) {
  const navList = document.querySelector('.navbar-nav.ms-auto');
  if (!navList) return;

  const wrapper = document.createElement('li');
  wrapper.className = 'nav-item d-flex align-items-center gap-2 ms-3';
  wrapper.innerHTML = `
    <span class="text-white small">${user.nombre}</span>
    <button type="button" class="btn btn-sm btn-light" id="logoutBtn">Salir</button>
  `;

  navList.appendChild(wrapper);

  const logoutBtn = document.getElementById('logoutBtn');
  logoutBtn.addEventListener('click', async () => {
    try {
      await logout();
    } finally {
      window.location.href = '../vistas/login.html';
    }
  });
}

async function protectAdminPage() {
  try {
    const session = await getCurrentSession();

    if (!session.authenticated || !session.user || session.user.rol !== 'admin') {
      window.location.href = '../vistas/login.html';
      return;
    }

    mountAdminUser(session.user);
  } catch (error) {
    window.location.href = '../vistas/login.html';
  }
}

document.addEventListener('DOMContentLoaded', protectAdminPage);
