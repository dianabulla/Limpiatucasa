const CLIENTS_API = '../apis/clients.php';

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString('es-CO');
}

async function loadClients() {
  const body = document.getElementById('clientesBody');

  try {
    const response = await fetch(CLIENTS_API);
    const payload = await response.json();

    if (!payload.ok) {
      throw new Error(payload.message || 'Error al consultar clientes.');
    }

    if (payload.data.length === 0) {
      body.innerHTML = '<tr><td colspan="7" class="text-center">No hay clientes registrados.</td></tr>';
      return;
    }

    body.innerHTML = payload.data.map((client) => `
      <tr>
        <td>#${client.id}</td>
        <td>${client.nombre}</td>
        <td>${client.telefono}</td>
        <td>${client.direccion}, ${client.barrio}</td>
        <td>${client.servicios_solicitados}</td>
        <td>${formatDate(client.ultima_fecha)}</td>
        <td><span class="badge text-bg-secondary">Solo lectura</span></td>
      </tr>
    `).join('');
  } catch (error) {
    body.innerHTML = `<tr><td colspan="7" class="text-center text-danger">${error.message}</td></tr>`;
  }
}

document.addEventListener('DOMContentLoaded', loadClients);
