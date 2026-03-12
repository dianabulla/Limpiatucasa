const PROFESSIONALS_API = '../apis/professionals.php';

function fallbackPhoto(url) {
  return url || 'https://via.placeholder.com/400x250?text=Profesional';
}

async function loadProfessionals() {
  const grid = document.getElementById('profesionalesGrid');

  try {
    const response = await fetch(PROFESSIONALS_API);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'No fue posible obtener profesionales.');
    }

    if (payload.data.length === 0) {
      grid.innerHTML = '<div class="col-12"><div class="alert alert-info">No hay profesionales registrados.</div></div>';
      return;
    }

    grid.innerHTML = payload.data.map((pro) => `
      <div class="col-md-4">
        <div class="card h-100">
          <img src="${fallbackPhoto(pro.foto_url)}" class="card-img-top" alt="${pro.nombre}">
          <div class="card-body">
            <h5 class="card-title">${pro.nombre}</h5>
            <p class="card-text"><strong>Telefono:</strong> ${pro.telefono}</p>
            <p class="card-text"><strong>Direccion:</strong> ${pro.direccion}</p>
            <p class="card-text"><strong>Experiencia:</strong> ${pro.experiencia}</p>
            <span class="badge ${pro.activo ? 'text-bg-success' : 'text-bg-secondary'}">${pro.activo ? 'Activo' : 'Inactivo'}</span>
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-danger">${error.message}</div></div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadProfessionals);
