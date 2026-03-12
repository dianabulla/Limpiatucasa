<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/api_helpers.php';
require_once __DIR__ . '/../controlers/professionals_controller.php';

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        jsonResponse(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
    }

    jsonResponse([
        'ok' => true,
        'data' => listProfessionals(),
    ]);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => $e->getMessage()], 500);
}
