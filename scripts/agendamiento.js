const API_BASE = '../apis';

function formatCOP(value) {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}

async function loadServices() {
  const select = document.getElementById('servicio_id');

  try {
    const response = await fetch(`${API_BASE}/services.php`);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'No fue posible cargar servicios.');
    }

    select.innerHTML = '<option value="">Selecciona un servicio</option>';

    payload.data.forEach((service) => {
      const option = document.createElement('option');
      option.value = service.id;
      option.textContent = `${service.nombre} - ${formatCOP(service.precio)}`;
      select.appendChild(option);
    });
  } catch (error) {
    select.innerHTML = '<option value="">Error cargando servicios</option>';
    console.error(error);
  }
}

async function submitBooking(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const statusMessage = document.getElementById('statusMessage');
  const formData = new FormData(form);

  const payload = {
    nombre: formData.get('nombre'),
    telefono: formData.get('telefono'),
    direccion: formData.get('direccion'),
    barrio: formData.get('barrio'),
    servicio_id: formData.get('servicio_id'),
    fecha: formData.get('fecha'),
    hora: formData.get('hora'),
    correo: formData.get('correo') || null,
  };

  statusMessage.textContent = 'Enviando solicitud...';
  statusMessage.className = 'alert alert-info mt-3';

  try {
    const response = await fetch(`${API_BASE}/bookings.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'No se pudo registrar el agendamiento.');
    }

    form.reset();
    statusMessage.textContent = `Agendamiento #${result.data.id} creado con estado ${result.data.estado}.`;
    statusMessage.className = 'alert alert-success mt-3';
  } catch (error) {
    statusMessage.textContent = error.message;
    statusMessage.className = 'alert alert-danger mt-3';
  }
}

function setupYear() {
  const yearTag = document.getElementById('year');
  if (yearTag) {
    yearTag.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupYear();
  loadServices();

  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', submitBooking);
});
