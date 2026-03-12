<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/api_helpers.php';
require_once __DIR__ . '/../controlers/bookings_controller.php';
require_once __DIR__ . '/../controlers/auth_controller.php';

try {
    $method = $_SERVER['REQUEST_METHOD'];

    if ($method === 'GET') {
        $user = getAuthenticatedUser();

        if (!isAdminUser($user)) {
            jsonResponse(['ok' => false, 'message' => 'No autorizado.'], 401);
        }

        jsonResponse(['ok' => true, 'data' => listBookings()]);
    }

    if ($method === 'POST') {
        $payload = getJsonBody();
        $created = createBooking($payload);
        jsonResponse(['ok' => true, 'message' => 'Agendamiento creado.', 'data' => $created], 201);
    }

    if ($method === 'PATCH') {
        $user = getAuthenticatedUser();

        if (!isAdminUser($user)) {
            jsonResponse(['ok' => false, 'message' => 'No autorizado.'], 401);
        }

        $payload = getJsonBody();

        if (!isset($payload['id'], $payload['estado'])) {
            jsonResponse(['ok' => false, 'message' => 'id y estado son obligatorios.'], 400);
        }

        updateBookingStatus((int) $payload['id'], (string) $payload['estado']);
        jsonResponse(['ok' => true, 'message' => 'Estado actualizado.']);
    }

    jsonResponse(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
} catch (InvalidArgumentException $e) {
    jsonResponse(['ok' => false, 'message' => $e->getMessage()], 400);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => $e->getMessage()], 500);
}
