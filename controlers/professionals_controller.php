<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/database.php';

function listProfessionals(): array
{
    $db = Database::getConnection();
    $stmt = $db->query('SELECT id, nombre, telefono, direccion, experiencia, foto_url, activo FROM profesionales ORDER BY id DESC');
    return $stmt->fetchAll();
}
