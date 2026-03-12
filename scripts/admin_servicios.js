const SERVICES_API = '../apis/services.php';

function formatCOP(value) {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}

function imageFor(name) {
  const key = String(name || '').toLowerCase();

  if (key.includes('profunda')) return 'https://images.unsplash.com/photo-1581578731548-c64695cc6959?auto=format&fit=crop&w=800&q=80';
  if (key.includes('vidrios')) return 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80';
  if (key.includes('eco')) return 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=800&q=80';
  return 'https://images.unsplash.com/photo-1604881991720-67db5cc9d9f4?auto=format&fit=crop&w=800&q=80';
}

async function loadServices() {
  const grid = document.getElementById('serviciosGrid');

  try {
    const response = await fetch(SERVICES_API);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'No fue posible obtener servicios.');
    }

    if (payload.data.length === 0) {
      grid.innerHTML = '<div class="col-12"><div class="alert alert-info">No hay servicios disponibles.</div></div>';
      return;
    }

    grid.innerHTML = payload.data.map((service) => `
      <div class="col-md-4">
        <div class="card h-100">
          <img src="${imageFor(service.nombre)}" class="card-img-top" alt="${service.nombre}">
          <div class="card-body">
            <h5 class="card-title">${service.nombre}</h5>
            <p class="card-text">${service.descripcion}</p>
            <p class="text-success fw-bold">${formatCOP(service.precio)}</p>
            <span class="badge ${service.activo ? 'text-bg-success' : 'text-bg-secondary'}">${service.activo ? 'Activo' : 'Inactivo'}</span>
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-danger">${error.message}</div></div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadServices);
