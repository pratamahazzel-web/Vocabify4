<?php
/**
 * Template Konfigurasi Environment / Database Hosting
 * -------------------------------------------------------------------------
 * 1. Salin file ini menjadi `config/env.php` (jangan ubah file example ini).
 * 2. Isi kredensial MySQL dari panel hosting Anda (cPanel / hPanel / dsb).
 * 3. File `config/env.php` otomatis diabaikan oleh Git (.gitignore).
 */
return [
    'APP_ENV'   => 'production', // 'production' di hosting, 'local' di laptop
    'DB_HOST'   => 'localhost',  // Contoh: 'localhost' atau 'sqlXXX.infinityfree.com'
    'DB_PORT'   => '3306',
    'DB_NAME'   => 'vocabify_db',
    'DB_USER'   => 'root',
    'DB_PASS'   => '',
    'DB_ALLOW_SQLITE_FALLBACK' => false,
];
