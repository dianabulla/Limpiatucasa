const PROFESSIONALS_API_URL = '../apis/professionals.php';

function getPhoto(url) {
  return url || 'https://via.placeholder.com/400x250?text=Profesional';
}

async function loadProfessionalsCatalog() {
  const container = document.getElementById('profesionalesCatalogo');

  try {
    const response = await fetch(PROFESSIONALS_API_URL);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'No fue posible cargar profesionales.');
    }

    if (payload.data.length === 0) {
      container.innerHTML = '<div class="col-12"><div class="alert alert-info">Aun no hay profesionales disponibles.</div></div>';
      return;
    }

    container.innerHTML = payload.data
      .filter((pro) => Number(pro.activo) === 1)
      .map((pro) => `
        <div class="col-md-6 col-lg-4">
          <div class="card shadow-sm h-100">
            <img src="${getPhoto(pro.foto_url)}" class="card-img-top" alt="${pro.nombre}">
            <div class="card-body">
              <h5 class="card-title">${pro.nombre}</h5>
              <p class="card-text">${pro.experiencia}</p>
              <p class="card-text"><small class="text-muted">Telefono: ${pro.telefono}</small></p>
              <button class="btn btn-verde w-100" type="button" disabled>Disponible</button>
            </div>
          </div>
        </div>
      `)
      .join('');
  } catch (error) {
    container.innerHTML = `<div class="col-12"><div class="alert alert-danger">${error.message}</div></div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadProfessionalsCatalog);
