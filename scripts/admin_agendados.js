const BOOKINGS_API = '../apis/bookings.php';

const allowedStates = ['Pendiente', 'Confirmado', 'Pagado', 'Realizado', 'Rechazado'];

function formatDateTime(fecha, hora) {
  const date = new Date(`${fecha}T${hora}`);
  if (Number.isNaN(date.getTime())) {
    return `${fecha} ${hora}`;
  }
  return `${date.toLocaleDateString('es-CO')} - ${date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}`;
}

function getStateOptions(current) {
  return allowedStates
    .map((state) => `<option value="${state}" ${state === current ? 'selected' : ''}>${state}</option>`)
    .join('');
}

async function updateStatus(id, estado) {
  const response = await fetch(BOOKINGS_API, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id, estado }),
  });

  const payload = await response.json();

  if (!response.ok || !payload.ok) {
    throw new Error(payload.message || 'No se pudo actualizar el estado.');
  }
}

async function handleSave(event) {
  const button = event.target.closest('button[data-action="save"]');
  if (!button) return;

  const row = button.closest('tr');
  const id = Number(row.dataset.bookingId);
  const select = row.querySelector('select');

  button.disabled = true;
  button.textContent = 'Guardando...';

  try {
    await updateStatus(id, select.value);
    button.textContent = 'Guardado';
    setTimeout(() => {
      button.textContent = 'Guardar';
      button.disabled = false;
    }, 800);
  } catch (error) {
    button.textContent = 'Error';
    button.disabled = false;
    alert(error.message);
  }
}

async function loadBookings() {
  const body = document.getElementById('agendadosBody');

  try {
    const response = await fetch(BOOKINGS_API);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'No fue posible consultar agendamientos.');
    }

    if (payload.data.length === 0) {
      body.innerHTML = '<tr><td colspan="7" class="text-center">No hay servicios agendados.</td></tr>';
      return;
    }

    body.innerHTML = payload.data.map((booking) => `
      <tr data-booking-id="${booking.id}">
        <td>#${booking.id}</td>
        <td>${booking.cliente}</td>
        <td>${booking.servicio}</td>
        <td>${formatDateTime(booking.fecha, booking.hora)}</td>
        <td>${booking.profesional || 'Sin asignar'}</td>
        <td>
          <select class="form-select form-select-sm">
            ${getStateOptions(booking.estado)}
          </select>
        </td>
        <td><button type="button" class="btn btn-sm btn-success" data-action="save">Guardar</button></td>
      </tr>
    `).join('');
  } catch (error) {
    body.innerHTML = `<tr><td colspan="7" class="text-center text-danger">${error.message}</td></tr>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadBookings();
  document.getElementById('agendadosBody').addEventListener('click', handleSave);
});
