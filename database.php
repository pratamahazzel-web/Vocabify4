<?php
/**
 * Database Configuration & Connection
 * - Mendukung konfigurasi hosting via `config/env.php` atau Environment Variables
 * - Menggunakan MySQL (PDO) sebagai database utama
 * - Fallback otomatis ke SQLite hanya untuk environment lokal (XAMPP/PHP CLI)
 */

date_default_timezone_set('Asia/Jakarta');

function getAppConfig(): array {
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $fileConfig = [];
    $envFile = __DIR__ . '/env.php';
    if (file_exists($envFile)) {
        $loaded = require $envFile;
        if (is_array($loaded)) {
            $fileConfig = $loaded;
        }
    }

    $read = function (string $key, $default = null) use ($fileConfig) {
        if (array_key_exists($key, $fileConfig) && $fileConfig[$key] !== null && $fileConfig[$key] !== '') {
            return $fileConfig[$key];
        }
        $val = getenv($key);
        if ($val !== false && $val !== '') {
            return $val;
        }
        if (isset($_ENV[$key]) && $_ENV[$key] !== '') {
            return $_ENV[$key];
        }
        if (isset($_SERVER[$key]) && $_SERVER[$key] !== '') {
            return $_SERVER[$key];
        }
        return $default;
    };

    // Parse DATABASE_URL / MYSQL_URL if provided by PaaS (Railway/Render)
    $url = $read('MYSQL_URL') ?? $read('DATABASE_URL');
    $parsedUrl = $url ? parse_url((string) $url) : false;

    $host = $read('DB_HOST') ?? $read('MYSQLHOST') ?? ($parsedUrl['host'] ?? '127.0.0.1');
    $port = $read('DB_PORT') ?? $read('MYSQLPORT') ?? (isset($parsedUrl['port']) ? (string) $parsedUrl['port'] : '3306');
    $name = $read('DB_NAME') ?? $read('MYSQLDATABASE') ?? (isset($parsedUrl['path']) ? ltrim($parsedUrl['path'], '/') : 'vocabify_db');
    $user = $read('DB_USER') ?? $read('MYSQLUSER') ?? ($parsedUrl['user'] ?? 'root');
    $pass = $read('DB_PASS');
    if ($pass === null) {
        $pass = $read('MYSQLPASSWORD');
    }
    if ($pass === null && isset($parsedUrl['pass'])) {
        $pass = $parsedUrl['pass'];
    }
    if ($pass === null) {
        $pass = '';
    }

    $httpHost = $_SERVER['HTTP_HOST'] ?? '';
    $isLocalHost = ($httpHost === '')
        || preg_match('/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i', $httpHost) === 1
        || preg_match('/\.(local|test)(:\d+)?$/i', $httpHost) === 1;

    $appEnv = $read('APP_ENV', $isLocalHost ? 'local' : 'production');
    $fallbackRaw = $read('DB_ALLOW_SQLITE_FALLBACK', null);
    if ($fallbackRaw === null) {
        $allowSqlite = ($appEnv === 'local') && !file_exists($envFile);
    } else {
        $allowSqlite = filter_var($fallbackRaw, FILTER_VALIDATE_BOOLEAN);
    }

    if ($appEnv === 'production') {
        ini_set('display_errors', '0');
    }

    $config = [
        'APP_ENV'                  => $appEnv,
        'DB_HOST'                  => $host,
        'DB_PORT'                  => $port,
        'DB_NAME'                  => $name,
        'DB_USER'                  => $user,
        'DB_PASS'                  => $pass,
        'DB_ALLOW_SQLITE_FALLBACK' => $allowSqlite,
    ];

    return $config;
}

function getDB(): PDO {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    $cfg = getAppConfig();
    $sessionActive = (session_status() === PHP_SESSION_ACTIVE);
    $skipMysql = $cfg['DB_ALLOW_SQLITE_FALLBACK']
        && $sessionActive
        && isset($_SESSION['db_mysql_offline_until'])
        && $_SESSION['db_mysql_offline_until'] > time();

    if (!$skipMysql) {
        try {
            $dsn = sprintf(
                'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
                $cfg['DB_HOST'],
                $cfg['DB_PORT'],
                $cfg['DB_NAME']
            );
            $pdo = new PDO(
                $dsn,
                $cfg['DB_USER'],
                $cfg['DB_PASS'],
                [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                    PDO::ATTR_TIMEOUT            => $cfg['APP_ENV'] === 'production' ? 5 : 1,
                ]
            );
            if ($sessionActive) {
                unset($_SESSION['db_mysql_offline_until']);
            }
            return $pdo;
        } catch (PDOException $e) {
            error_log('[Vocabify DB Error] ' . $e->getMessage());

            if (!$cfg['DB_ALLOW_SQLITE_FALLBACK']) {
                http_response_code(500);
                die('Koneksi database MySQL gagal. Pastikan database sudah di-import dan kredensial di config/env.php sudah benar.');
            }

            if ($sessionActive) {
                $_SESSION['db_mysql_offline_until'] = time() + 30;
            }
        }
    }

    // Fallback ke SQLite hanya untuk environment lokal jika MySQL belum menyala
    $sqliteDir = __DIR__ . '/../database';
    if (!is_dir($sqliteDir)) {
        mkdir($sqliteDir, 0777, true);
    }
    $sqlitePath = $sqliteDir . '/vocabify.sqlite';
    $needsSeed  = !file_exists($sqlitePath) || filesize($sqlitePath) === 0;

    $pdo = new PDO('sqlite:' . $sqlitePath, null, null, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA foreign_keys = ON;');

    if ($needsSeed) {
        initSqliteDatabase($pdo);
    }

    return $pdo;
}

function initSqliteDatabase(PDO $pdo): void {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            full_name TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            description TEXT NULL,
            icon TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS difficulty_levels (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            level_name TEXT NOT NULL,
            code TEXT NOT NULL UNIQUE,
            description TEXT NULL,
            sort_order INTEGER DEFAULT 1
        );

        CREATE TABLE IF NOT EXISTS vocabularies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            difficulty_level_id INTEGER NOT NULL REFERENCES difficulty_levels(id) ON DELETE CASCADE,
            word TEXT NOT NULL,
            translation TEXT NOT NULL,
            part_of_speech TEXT NULL,
            part_of_speech_id TEXT NULL,
            phonetic TEXT NULL,
            example_sentence TEXT NULL,
            example_translation TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS quiz_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            difficulty_level_id INTEGER NOT NULL REFERENCES difficulty_levels(id) ON DELETE CASCADE,
            vocabulary_id INTEGER NULL REFERENCES vocabularies(id) ON DELETE SET NULL,
            word_label TEXT NULL,
            question TEXT NOT NULL,
            example_context TEXT NULL,
            explanation TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS quiz_options (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quiz_question_id INTEGER NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
            option_text TEXT NOT NULL,
            is_correct INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS cloze_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            difficulty_level_id INTEGER NOT NULL REFERENCES difficulty_levels(id) ON DELETE CASCADE,
            vocabulary_id INTEGER NULL REFERENCES vocabularies(id) ON DELETE SET NULL,
            sentence_with_blank TEXT NOT NULL,
            clue TEXT NULL,
            correct_answer TEXT NOT NULL,
            explanation TEXT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS quiz_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            difficulty_level_id INTEGER NOT NULL REFERENCES difficulty_levels(id) ON DELETE CASCADE,
            total_questions INTEGER NOT NULL,
            correct_answers INTEGER NOT NULL,
            wrong_answers INTEGER NOT NULL,
            score INTEGER NOT NULL,
            duration_seconds INTEGER DEFAULT 0,
            completed_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS cloze_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
            difficulty_level_id INTEGER NOT NULL REFERENCES difficulty_levels(id) ON DELETE CASCADE,
            total_questions INTEGER NOT NULL,
            correct_answers INTEGER NOT NULL,
            wrong_answers INTEGER NOT NULL DEFAULT 0,
            score INTEGER NOT NULL,
            duration_seconds INTEGER DEFAULT 0,
            completed_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    ");

    require_once __DIR__ . '/../includes/seed_sqlite.php';
    seedSqliteData($pdo);
}
