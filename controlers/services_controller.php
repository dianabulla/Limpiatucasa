<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/database.php';

function listServices(): array
{
    $db = Database::getConnection();
    $stmt = $db->query('SELECT id, nombre, descripcion, precio, activo FROM servicios ORDER BY id DESC');
    return $stmt->fetchAll();
}
