<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/database.php';

function listClients(): array
{
    $db = Database::getConnection();

    $sql = 'SELECT c.id,
                   c.nombre,
                   c.telefono,
                   c.direccion,
                   c.barrio,
                   COUNT(a.id) AS servicios_solicitados,
                   MAX(a.fecha) AS ultima_fecha
            FROM clientes c
            LEFT JOIN agendamientos a ON a.cliente_id = c.id
            GROUP BY c.id
            ORDER BY c.id DESC';

    $stmt = $db->query($sql);
    return $stmt->fetchAll();
}
