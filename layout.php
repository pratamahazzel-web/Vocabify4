<?php
require_once __DIR__ . '/auth.php';

function renderBrandLogo(bool $large = false, string $href = 'index.php'): void {
    $cls = $large ? 'brand-logo brand-logo--lg' : 'brand-logo';
    ?>
    <a href="<?= e($href) ?>" class="<?= $cls ?>">
        <img src="assets/figma/logo-vocabify.png" alt="Vocabify Logo">
        <div>
            <div class="brand-title">VOCAB<span>IFY</span></div>
            <div class="brand-sub">LET'S GET WORDY!</div>
        </div>
    </a>
    <?php
}

function renderAmicoIllustration(): void {
    ?>
    <div class="amico-illustration" aria-hidden="true">
        <img src="assets/figma/amico-floor.svg" alt="" style="left:0; top:214.77px; width:396px; height:247.23px;">
        <img src="assets/figma/amico-shadows.svg" alt="" style="left:18.27px; top:264px; width:355.75px; height:187.18px;">
        <img src="assets/figma/amico-character.svg" alt="" style="left:59.82px; top:58.46px; width:302.02px; height:374.16px;">
        <img src="assets/figma/amico-paper.svg" alt="" style="left:233.18px; top:229.59px; width:74.2px; height:52.2px;">
        <img src="assets/figma/amico-pencil.svg" alt="" style="left:253.78px; top:201.9px; width:35.91px; height:24.04px;">
        <img src="assets/figma/amico-lamp.svg" alt="" style="left:284.62px; top:141.11px; width:58.98px; height:103.86px;">
        <img src="assets/figma/amico-backpack.svg" alt="" style="left:20.95px; top:264.12px; width:84.78px; height:126.85px;">
        <img src="assets/figma/amico-book.svg" alt="" style="left:99.34px; top:370.74px; width:97.49px; height:73.21px;">
        <img src="assets/figma/amico-book1.svg" alt="" style="left:102.86px; top:355.88px; width:90.41px; height:67.88px;">
        <img src="assets/figma/amico-bubble.svg" alt="" style="left:185.82px; top:0; width:74.44px; height:93.93px;">
    </div>
    <?php
}

function renderAppShellStart(string $pageTitle, string $activeNav, bool $wide = false): void {
    $user = currentUser();
    $displayName = $user ? $user['full_name'] : 'Mode Tamu';
    $navItems = [
        ['key' => 'beranda',      'label' => 'Beranda',      'href' => 'beranda.php',                  'icon' => 'assets/figma/nav-beranda.svg'],
        ['key' => 'vocabulary',   'label' => 'Vocabulary',   'href' => 'vocabulary.php',               'icon' => 'assets/figma/nav-vocabulary.svg'],
        ['key' => 'flashcard',    'label' => 'Flashcard',    'href' => 'setup.php?feature=flashcard',  'icon' => 'assets/figma/nav-flashcard.svg'],
        ['key' => 'quiz',         'label' => 'Quiz',         'href' => 'setup.php?feature=quiz',       'icon' => 'assets/figma/nav-quiz.svg'],
        ['key' => 'kata-rumpang', 'label' => 'Kata rumpang', 'href' => 'setup.php?feature=kata-rumpang', 'icon' => 'assets/figma/nav-rumpang.svg'],
        ['key' => 'hasil',        'label' => 'Hasil belajar','href' => 'hasil.php',                    'icon' => 'assets/figma/nav-hasil.svg'],
    ];
    ?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($pageTitle) ?> — Vocabify</title>
    <link rel="stylesheet" href="assets/css/styles.css?v=<?= @filemtime(__DIR__ . '/../assets/css/styles.css') ?: '2' ?>">
    <script src="https://unpkg.com/@phosphor-icons/web@2.1.2"></script>
    <script src="assets/js/vocabify-fx.js?v=<?= @filemtime(__DIR__ . '/../assets/js/vocabify-fx.js') ?: '1' ?>" defer></script>
</head>
<body>
<header class="app-header">
    <?php renderBrandLogo(false, 'index.php'); ?>
    <div style="display:flex; align-items:center; gap:12px;">
        <span id="vfxLangMount"></span>
        <?php if (!$user): ?>
            <a href="login.php" class="btn-pill-auth btn-pill-login" style="font-size:14px; padding:8px 18px; transform:none;">Login untuk Simpan Progres</a>
        <?php endif; ?>
        <button class="mobile-menu-btn" type="button" onclick="document.getElementById('appSidebar').classList.toggle('open')">
            ☰ Menu
        </button>
    </div>
</header>

<div class="app-layout">
    <aside class="app-sidebar" id="appSidebar">
        <div>
            <div class="sidebar-profile">
                <span><?= e($displayName) ?></span>
                <?php if (!$user): ?>
                    <span class="sidebar-guest-pill">Tamu</span>
                <?php endif; ?>
            </div>
            <nav class="sidebar-nav">
                <?php foreach ($navItems as $item): ?>
                    <a href="<?= e($item['href']) ?>" class="sidebar-link <?= $activeNav === $item['key'] ? 'active' : '' ?>">
                        <img src="<?= e($item['icon']) ?>" alt="">
                        <span><?= e($item['label']) ?></span>
                    </a>
                <?php endforeach; ?>
            </nav>
        </div>

        <div class="sidebar-bottom">
            <a href="bantuan.php" class="sidebar-link <?= $activeNav === 'bantuan' ? 'active' : '' ?>">
                <img src="assets/figma/nav-help.svg" alt="">
                <span>Bantuan</span>
            </a>
            <?php if ($user): ?>
                <a href="logout.php" class="sidebar-link sidebar-link--logout">
                    <img src="assets/figma/nav-logout.svg" alt="">
                    <span>Logout Account</span>
                </a>
            <?php else: ?>
                <a href="login.php" class="sidebar-link" style="color: var(--brand-blue); font-weight: 600;">
                    <img src="assets/figma/icon-user.svg" alt="">
                    <span>Login / Daftar</span>
                </a>
            <?php endif; ?>
        </div>
    </aside>

    <main class="app-main<?= $wide ? ' app-main--wide' : '' ?>">
    <?php
}

function renderAppShellEnd(): void {
    ?>
    </main>
</div>
</body>
</html>
    <?php
}
