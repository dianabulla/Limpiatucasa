<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/api_helpers.php';
require_once __DIR__ . '/../controlers/auth_controller.php';

try {
    $method = $_SERVER['REQUEST_METHOD'];

    if ($method === 'GET') {
        $user = getAuthenticatedUser();

        jsonResponse([
            'ok' => true,
            'authenticated' => $user !== null,
            'user' => $user,
        ]);
    }

    if ($method === 'POST') {
        $payload = getJsonBody();

        $correo = trim((string) ($payload['correo'] ?? ''));
        $clave = (string) ($payload['clave'] ?? '');

        if ($correo === '' || $clave === '') {
            jsonResponse(['ok' => false, 'message' => 'Correo y contrasena son obligatorios.'], 400);
        }

        $user = authenticateUser($correo, $clave);

        if ($user === null) {
            jsonResponse(['ok' => false, 'message' => 'Credenciales invalidas.'], 401);
        }

        jsonResponse([
            'ok' => true,
            'message' => 'Sesion iniciada.',
            'user' => $user,
        ]);
    }

    if ($method === 'DELETE') {
        logoutCurrentUser();
        jsonResponse(['ok' => true, 'message' => 'Sesion cerrada.']);
    }

    jsonResponse(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
} catch (Throwable $e) {
    jsonResponse(['ok' => false, 'message' => $e->getMessage()], 500);
}
