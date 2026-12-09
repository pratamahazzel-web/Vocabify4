<?php
/**
 * Authentication & Session Helpers
 * Kompatibel dengan PHP Native di shared hosting maupun localhost.
 */

if (session_status() === PHP_SESSION_NONE) {
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

    if (PHP_VERSION_ID >= 70300) {
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => '/',
            'secure'   => $isHttps,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    }

    // Jika handler adalah 'files', pastikan path default bisa ditulisi;
    // jika tidak bisa (misal environment terbatas), fallback ke database/sessions.
    if (ini_get('session.save_handler') === 'files') {
        $defaultPath = session_save_path() ?: sys_get_temp_dir();
        // Strip N;MODE; prefix if configured in php.ini
        $cleanPath = strpos($defaultPath, ';') !== false
            ? substr($defaultPath, strrpos($defaultPath, ';') + 1)
            : $defaultPath;

        $probeOk = false;
        if ($cleanPath !== '' && is_dir($cleanPath)) {
            $probeFile = rtrim($cleanPath, '/\\') . DIRECTORY_SEPARATOR . '.sess_probe_' . getmypid();
            $fp = @fopen($probeFile, 'wb');
            if ($fp !== false) {
                @fclose($fp);
                @unlink($probeFile);
                $probeOk = true;
            }
        }

        if (!$probeOk) {
            $localSessDir = __DIR__ . '/../database/sessions';
            if (!is_dir($localSessDir)) {
                @mkdir($localSessDir, 0777, true);
            }
            $resolvedSess = realpath($localSessDir);
            if ($resolvedSess !== false) {
                ini_set('session.save_path', $resolvedSess);
                session_save_path($resolvedSess);
            }
        }
    }

    session_start();
}

function isLoggedIn(): bool {
    return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
}

function currentUser(): ?array {
    if (!isLoggedIn()) {
        return null;
    }
    return [
        'id'        => (int) $_SESSION['user_id'],
        'username'  => $_SESSION['username'] ?? '',
        'full_name' => $_SESSION['full_name'] ?: ($_SESSION['username'] ?? 'Pelajar'),
        'email'     => $_SESSION['email'] ?? '',
    ];
}

function setUserSession(array $user): void {
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_regenerate_id(true);
    }
    $_SESSION['user_id']   = (int) $user['id'];
    $_SESSION['username']  = $user['username'];
    $_SESSION['full_name'] = $user['full_name'] ?? $user['username'];
    $_SESSION['email']     = $user['email'];
}

function clearUserSession(): void {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
}

function e(?string $str): string {
    return htmlspecialchars((string) $str, ENT_QUOTES, 'UTF-8');
}
