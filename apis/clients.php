<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/api_helpers.php';
require_once __DIR__ . '/../controlers/clients_controller.php';
require_once __DIR__ . '/../controlers/auth_controller.php';

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        jsonResponse(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
    }

    $user = getAuthenticatedUser();

    if (!isAdminUser($user)) {
        jsonResponse(['ok' => false, 'message' => 'No autorizado.'], 401);
    }

    jsonResponse([
        'ok' => true,
        'data' => listClients(),
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => $e->getMessage()], 500);
}
