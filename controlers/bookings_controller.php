<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/database.php';

function listBookings(): array
{
    $db = Database::getConnection();
    $sql = 'SELECT a.id,
                   c.nombre AS cliente,
                   c.telefono,
                   c.direccion,
                   c.barrio,
                   s.nombre AS servicio,
                   p.nombre AS profesional,
                   a.fecha,
                   a.hora,
                   a.estado,
                   a.notas,
                   a.cliente_id,
                   a.servicio_id,
                   a.profesional_id
            FROM agendamientos a
            INNER JOIN clientes c ON c.id = a.cliente_id
            INNER JOIN servicios s ON s.id = a.servicio_id
            LEFT JOIN profesionales p ON p.id = a.profesional_id
            ORDER BY a.fecha DESC, a.hora DESC';

    $stmt = $db->query($sql);
    return $stmt->fetchAll();
}

function createBooking(array $payload): array
{
    $requiredFields = ['nombre', 'telefono', 'direccion', 'barrio', 'servicio_id', 'fecha', 'hora'];

    foreach ($requiredFields as $field) {
        if (!isset($payload[$field]) || trim((string) $payload[$field]) === '') {
            throw new InvalidArgumentException("El campo {$field} es obligatorio.");
        }
    }

    $db = Database::getConnection();
    $db->beginTransaction();

    try {
        $clientSql = 'INSERT INTO clientes (nombre, telefono, direccion, barrio, correo)
                      VALUES (:nombre, :telefono, :direccion, :barrio, :correo)';

        $clientStmt = $db->prepare($clientSql);
        $clientStmt->execute([
            ':nombre' => trim((string) $payload['nombre']),
            ':telefono' => trim((string) $payload['telefono']),
            ':direccion' => trim((string) $payload['direccion']),
            ':barrio' => trim((string) $payload['barrio']),
            ':correo' => isset($payload['correo']) ? trim((string) $payload['correo']) : null,
        ]);

        $clienteId = (int) $db->lastInsertId();

        $bookingSql = 'INSERT INTO agendamientos (cliente_id, servicio_id, profesional_id, fecha, hora, estado, notas)
                       VALUES (:cliente_id, :servicio_id, :profesional_id, :fecha, :hora, :estado, :notas)';

        $bookingStmt = $db->prepare($bookingSql);
        $bookingStmt->execute([
            ':cliente_id' => $clienteId,
            ':servicio_id' => (int) $payload['servicio_id'],
            ':profesional_id' => isset($payload['profesional_id']) && $payload['profesional_id'] !== ''
                ? (int) $payload['profesional_id']
                : null,
            ':fecha' => (string) $payload['fecha'],
            ':hora' => (string) $payload['hora'],
            ':estado' => 'Pendiente',
            ':notas' => isset($payload['notas']) ? trim((string) $payload['notas']) : null,
        ]);

        $bookingId = (int) $db->lastInsertId();
        $db->commit();

        return [
            'id' => $bookingId,
            'cliente_id' => $clienteId,
            'estado' => 'Pendiente',
        ];
    } catch (Throwable $e) {
        $db->rollBack();
        throw $e;
    }
}

function updateBookingStatus(int $bookingId, string $status): void
{
    $allowed = ['Pendiente', 'Confirmado', 'Pagado', 'Realizado', 'Rechazado'];

    if (!in_array($status, $allowed, true)) {
        throw new InvalidArgumentException('Estado no valido.');
    }

    $db = Database::getConnection();
    $stmt = $db->prepare('UPDATE agendamientos SET estado = :estado WHERE id = :id');
    $stmt->execute([
        ':estado' => $status,
        ':id' => $bookingId,
    ]);
}
