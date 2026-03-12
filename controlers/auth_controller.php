<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/database.php';
require_once __DIR__ . '/../models/session.php';

function getAuthenticatedUser(): ?array
{
    startAppSession();

    if (!isset($_SESSION['user']) || !is_array($_SESSION['user'])) {
        return null;
    }

    return $_SESSION['user'];
}

function isAdminUser(?array $user): bool
{
    return is_array($user) && ($user['rol'] ?? '') === 'admin';
}

function authenticateUser(string $correo, string $clave): ?array
{
    $db = Database::getConnection();

    $stmt = $db->prepare('SELECT id, nombre, correo, clave_hash, rol FROM usuarios WHERE correo = :correo LIMIT 1');
    $stmt->execute([':correo' => $correo]);
    $user = $stmt->fetch();

    if (!$user) {
        return null;
    }

    if (!verifyPassword((string) $clave, (string) $user['clave_hash'])) {
        return null;
    }

    startAppSession();

    session_regenerate_id(true);

    $_SESSION['user'] = [
        'id' => (int) $user['id'],
        'nombre' => (string) $user['nombre'],
        'correo' => (string) $user['correo'],
        'rol' => (string) $user['rol'],
    ];

    return $_SESSION['user'];
}

function logoutCurrentUser(): void
{
    startAppSession();

    $_SESSION = [];

    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], (bool) $params['secure'], (bool) $params['httponly']);
    }

    session_destroy();
}

function verifyPassword(string $plainPassword, string $storedHash): bool
{
    $passwordInfo = password_get_info($storedHash);

    if (($passwordInfo['algo'] ?? 0) !== 0) {
        return password_verify($plainPassword, $storedHash);
    }

    if (preg_match('/^[a-f0-9]{64}$/i', $storedHash) === 1) {
        return hash_equals(strtolower($storedHash), hash('sha256', $plainPassword));
    }

    return hash_equals($storedHash, $plainPassword);
}
