const AUTH_API = '../apis/auth.php';

async function fetchSession() {
  const response = await fetch(AUTH_API, {
    method: 'GET',
    credentials: 'include',
  });

  return response.json();
}

async function login(correo, clave) {
  const response = await fetch(AUTH_API, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ correo, clave }),
  });

  const payload = await response.json();

  if (!response.ok || !payload.ok) {
    throw new Error(payload.message || 'No fue posible iniciar sesion.');
  }

  return payload;
}

function showMessage(text, type) {
  const box = document.getElementById('loginMessage');
  box.className = `alert alert-${type} mt-3`;
  box.textContent = text;
}

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const correo = String(data.get('correo') || '').trim();
  const clave = String(data.get('clave') || '');

  try {
    showMessage('Validando credenciales...', 'info');
    const result = await login(correo, clave);

    if (result.user.rol === 'admin') {
      window.location.href = '../admin/panel_admin.html';
      return;
    }

    window.location.href = '../inicio.html';
  } catch (error) {
    showMessage(error.message, 'danger');
  }
}

async function initLoginView() {
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', handleSubmit);

  try {
    const session = await fetchSession();

    if (session.authenticated && session.user && session.user.rol === 'admin') {
      window.location.href = '../admin/panel_admin.html';
    }
  } catch (error) {
    console.error(error);
  }
}

document.addEventListener('DOMContentLoaded', initLoginView);
