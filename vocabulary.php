<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/includes/layout.php';

$pdo = getDB();
$initialCatId   = isset($_GET['category_id']) ? (int) $_GET['category_id'] : 0;
$initialLevelId = isset($_GET['level_id']) ? (int) $_GET['level_id'] : 0;

$categories = $pdo->query("SELECT id, name, slug, description FROM categories ORDER BY id ASC")->fetchAll();
$levels     = $pdo->query("SELECT id, level_name, code, description FROM difficulty_levels ORDER BY sort_order ASC")->fetchAll();

$vocabRows = $pdo->query("
    SELECT v.*, c.name AS category_name, d.level_name, d.code AS level_code
    FROM vocabularies v
    JOIN categories c ON v.category_id = c.id
    JOIN difficulty_levels d ON v.difficulty_level_id = d.id
    ORDER BY v.id ASC
")->fetchAll();

$nuanceMap = [
    1 => 'Cocok dipakai saat bercerita tentang aktivitas harian, rutinitas pagi, dan gaya hidup sehari-hari dengan nada santai namun tetap natural.',
    2 => 'Sering muncul dalam percakapan di restoran, kafe, memesan makanan, atau membahas rasa masakan bersama teman.',
    3 => 'Umum digunakan di lingkungan kelas, diskusi tugas, perpustakaan, serta penulisan akademik ringan.',
    4 => 'Praktis dipakai saat berada di bandara, stasiun, memesan tiket, atau menyusun rencana perjalanan.',
];

$synonymMap = [
    'Habit'     => ['Routine', 'Custom', 'Practice'],
    'Journey'   => ['Trip', 'Voyage', 'Expedition'],
    'Leisure'   => ['Free time', 'Spare time', 'Relaxation'],
    'Schedule'  => ['Timetable', 'Agenda', 'Plan'],
    'Task'      => ['Duty', 'Assignment', 'Chore'],
    'Delicious' => ['Tasty', 'Flavorful', 'Yummy'],
    'Beverage'  => ['Drink', 'Refreshment'],
    'Resilient' => ['Tough', 'Adaptable', 'Strong'],
    'Itinerary' => ['Travel plan', 'Route', 'Schedule'],
];

$trapMap = [
    'Habit'     => 'Jangan tertukar dengan "Hobby" (hobi/kesenangan). "Habit" adalah kebiasaan rutin, baik disadari maupun tidak.',
    'Journey'   => '"Journey" lebih menekankan proses perjalanan jauh, berbeda dengan "Trip" yang biasanya pulang-pergi singkat.',
    'Schedule'  => 'Di Inggris dilafalkan /ˈʃed.juːl/ (shed-yul), sedangkan di Amerika /ˈskedʒ.uːl/ (sked-jul). Keduanya benar!',
    'Library'   => 'Hati-hati false friend! "Library" berarti perpustakaan, BUKAN toko buku ("Bookstore").',
    'Resilient' => 'Bukan sekadar "keras kepala" (stubborn), melainkan mampu bangkit kembali secara positif setelah menghadapi masalah.',
];

foreach ($vocabRows as &$row) {
    $w = $row['word'];
    $catId = (int) $row['category_id'];
    $row['nuance'] = $nuanceMap[$catId] ?? 'Digunakan secara luas dalam percakapan sehari-hari maupun tulisan formal ringan.';
    $row['synonyms'] = $synonymMap[$w] ?? [ucfirst($row['part_of_speech'] ?? 'word'), $row['category_name']];
    $row['warning'] = $trapMap[$w] ?? ('Perhatikan jenis katanya (' . ($row['part_of_speech_id'] ?: $row['part_of_speech']) . ') agar tepat posisinya saat menyusun kalimat.');
}
unset($row);

renderAppShellStart('Kamus Tematik', 'vocabulary', true);
?>

<!-- Toolbar Atas Kamus Tematik -->
<div class="kamus-top-bar">
    <div class="kamus-nav-pills">
        <a href="beranda.php" class="kamus-back-btn">
            <i class="ph-bold ph-arrow-left"></i> Beranda
        </a>
        <div class="kamus-crumb-pill">
            <span>Vocabify</span>
            <i class="ph-bold ph-caret-right" style="font-size:11px;"></i>
            <strong>Modul 01: Kamus Tematik</strong>
        </div>
    </div>

    <div class="kamus-actions-bar">
        <div class="kamus-search-box">
            <i class="ph-bold ph-magnifying-glass" style="color:var(--muted);"></i>
            <input type="text" id="kamusSearch" placeholder="Cari kosakata atau arti... (Tekan '/')" autocomplete="off">
        </div>

        <button type="button" id="btnToggleHafalan" class="kamus-pill-btn kamus-pill-btn--pink-soft">
            <i class="ph-bold ph-eye-slash"></i>
            <span id="hafalanLabel">Mode Hafalan: OFF</span>
        </button>

        <button type="button" id="btnOpenSaved" class="kamus-pill-btn kamus-pill-btn--pink">
            <i class="ph-bold ph-bookmark-simple"></i>
            <span>Tersimpan</span>
            <span class="kamus-saved-badge" id="savedCountBadge">0</span>
        </button>
    </div>
</div>

<!-- Hero Banner Kamus Tematik -->
<div class="kamus-hero-banner">
    <i class="ph-duotone ph-book-open-text kamus-hero-watermark" aria-hidden="true"></i>
    <div class="kamus-hero-grid">
        <div style="max-width:740px;">
            <span class="kamus-hero-tag">✨ Modul 01: Kamus Tematik Widescreen</span>
            <h1 class="page-title" style="margin-bottom:8px;">Kamus Tematik Praktis :3</h1>
            <p class="page-subtitle" style="margin-bottom:0;">
                Kumpulan kosakata pilihan dari kehidupan sehari-hari, kuliner, sekolah, hingga perjalanan. Dilengkapi audio native US &amp; UK, nuansa pemakaian, dan latihan kalimat.
            </p>
            <div class="kamus-hero-chips">
                <span class="kamus-hero-chip"><i class="ph-bold ph-translate"></i> <?= count($vocabRows) ?> Kosakata Aktif</span>
                <span class="kamus-hero-chip"><i class="ph-bold ph-speaker-high"></i> Audio US &amp; UK Native</span>
                <span class="kamus-hero-chip"><i class="ph-bold ph-chats-circle"></i> Nuansa &amp; Konteks Ngobrol</span>
            </div>
        </div>

        <div class="kamus-level-filters">
            <div style="font-size:12.5px; font-weight:800; color:var(--ink-dark);">Filter Tingkat Kesulitan:</div>
            <button type="button" class="kamus-level-btn active" data-level="0">⚡ Semua Level</button>
            <?php foreach ($levels as $lvl): ?>
                <?php
                    $dot = $lvl['code'] === 'easy' ? '🟢 Mudah (Santai)' : ($lvl['code'] === 'medium' ? '🟡 Sedang (Harian)' : '🔴 Sulit &amp; Advanced');
                ?>
                <button type="button" class="kamus-level-btn" data-level="<?= (int)$lvl['id'] ?>"><?= $dot ?></button>
            <?php endforeach; ?>
        </div>
    </div>
</div>

<!-- Widescreen 3-Column Workspace -->
<div class="kamus-3col-grid">
    <!-- Kolom Kiri: Kategori Tema + Progres Dikuasai + Tips -->
    <div class="kamus-sticky">
        <div class="kamus-card">
            <div class="kamus-panel-header">
                <span style="font-size:15px; font-weight:800; display:inline-flex; align-items:center; gap:6px;">
                    <i class="ph-bold ph-folders"></i> Kategori Tema
                </span>
                <span style="background:var(--yellow1); border:1.5px solid var(--ink); border-radius:999px; padding:2px 10px; font-size:11px; font-weight:800;">
                    <?= count($categories) ?> Tema
                </span>
            </div>

            <div class="kamus-theme-list" id="themeFilterList">
                <button type="button" class="kamus-theme-btn active" data-cat="0">
                    <span><i class="ph-bold ph-squares-four"></i> Semua Tema</span>
                    <span class="kamus-count-pill"><?= count($vocabRows) ?></span>
                </button>
                <?php foreach ($categories as $cat): ?>
                    <?php
                        $cnt = count(array_filter($vocabRows, fn($r) => (int)$r['category_id'] === (int)$cat['id']));
                    ?>
                    <button type="button" class="kamus-theme-btn" data-cat="<?= (int)$cat['id'] ?>">
                        <span><i class="ph-bold ph-chats-teardrop"></i> <?= e($cat['name']) ?></span>
                        <span class="kamus-count-pill"><?= $cnt ?></span>
                    </button>
                <?php endforeach; ?>
            </div>

            <div class="kamus-mastery-box">
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; font-weight:800; margin-bottom:8px;">
                    <span>Progres Dikuasai</span>
                    <span id="masteryCounter" style="color:#4f7d32;">0/<?= count($vocabRows) ?></span>
                </div>
                <div class="progress-track" style="margin-bottom:0; height:9px; background:#fff; border:1.5px solid var(--ink);">
                    <div class="progress-fill" id="masteryProgress" style="width:0%;"></div>
                </div>
            </div>

            <div class="kamus-tips-box">
                <div style="font-weight:800; margin-bottom:4px;"><i class="ph-bold ph-lightbulb"></i> Tips Belajar Vocab</div>
                Aktifkan <strong>Mode Hafalan</strong> di atas untuk memburamkan arti bahasa Indonesia, lalu klik teks buram jika ingin mengintip!
            </div>
        </div>
    </div>

    <!-- Kolom Tengah: Daftar Kartu Kosakata -->
    <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="font-size:14px; font-weight:800;" id="showingCountLabel">Menampilkan <?= count($vocabRows) ?> Kosakata</span>
            <button type="button" id="btnResetFilters" class="kamus-pill-btn kamus-pill-btn--white" style="padding:5px 12px; font-size:12px;">
                <i class="ph-bold ph-arrow-counter-clockwise"></i> Reset Filter
            </button>
        </div>

        <div class="kamus-cards-list" id="wordCardsContainer"></div>
    </div>

    <!-- Kolom Kanan: Panel Detail Kosakata -->
    <div class="kamus-sticky">
        <div class="kamus-card" id="wordDetailPanel">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
                <div style="display:flex; gap:8px; flex-wrap:wrap;" id="detailBadgesLeft"></div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="btnToggleMastered" class="kamus-pill-btn kamus-pill-btn--white" style="padding:6px 12px; font-size:12px;">
                        <i class="ph-bold ph-check-circle"></i> <span id="masteredBtnText">Tandai Hafal</span>
                    </button>
                    <button type="button" id="btnToggleBookmark" class="kamus-pill-btn kamus-pill-btn--white" style="padding:6px 12px; font-size:12px;">
                        <i class="ph-bold ph-bookmark-simple"></i> <span id="bookmarkBtnText">Simpan</span>
                    </button>
                </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:4px;">
                <h2 style="font-size:34px; font-weight:800; line-height:1.1; color:var(--ink-dark);" id="detailWordTitle">-</h2>
                <span id="detailPosTag" style="background:var(--yellow-bright); border:1.5px solid var(--ink); border-radius:999px; padding:4px 12px; font-size:12px; font-weight:800;">noun</span>
            </div>
            <div id="detailIpaText" style="font-family:ui-monospace, monospace; font-size:14px; color:var(--muted); margin-bottom:14px;">/-/</div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
                <button type="button" id="btnSpeakUS" class="kamus-pill-btn kamus-pill-btn--yellow" style="border-radius:12px;">
                    <i class="ph-bold ph-speaker-high"></i> 🇺🇸 Audio US
                </button>
                <button type="button" id="btnSpeakUK" class="kamus-pill-btn kamus-pill-btn--white" style="border-radius:12px;">
                    <i class="ph-bold ph-speaker-high"></i> 🇬🇧 Audio UK
                </button>
            </div>

            <div class="kamus-detail-section" style="background:var(--bg-cream);">
                <div class="kamus-detail-kicker">ARTI &amp; MAKNA UTAMA <span id="peekHint" style="display:none; text-transform:none; font-weight:600;">(Klik teks buram untuk intip)</span></div>
                <div id="detailMeaning" style="font-size:18px; font-weight:800; color:var(--ink-dark);">-</div>
            </div>

            <div class="kamus-detail-section" style="background:var(--lilac-bg);">
                <div class="kamus-detail-kicker"><i class="ph-bold ph-chats-circle"></i> Nuansa &amp; Konteks Ngobrol</div>
                <p id="detailNuance" style="font-size:13.5px; color:var(--ink-dark);">-</p>
            </div>

            <div class="kamus-detail-section" style="background:#ffffff;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <div class="kamus-detail-kicker" style="margin-bottom:0;"><i class="ph-bold ph-quotes"></i> Contoh Kalimat Nyata</div>
                    <button type="button" id="btnSpeakExample" class="kamus-pill-btn kamus-pill-btn--pink-soft" style="padding:4px 10px; font-size:11.5px;">
                        <i class="ph-bold ph-speaker-high"></i> Dengar Kalimat
                    </button>
                </div>
                <p id="detailExampleEn" style="font-size:15.5px; font-weight:800; color:var(--ink-dark); margin-bottom:4px;">-</p>
                <p id="detailExampleId" style="font-size:13.5px; color:var(--muted);">-</p>
            </div>

            <div style="margin-bottom:12px;">
                <div class="kamus-detail-kicker">Sinonim &amp; Padanan Kata</div>
                <div id="detailSynonyms" style="display:flex; flex-wrap:wrap; gap:7px; margin-top:6px;"></div>
            </div>

            <div class="kamus-detail-section" style="background:rgba(251, 236, 167, 0.55);">
                <div class="kamus-detail-kicker" style="color:#7e2443;"><i class="ph-bold ph-warning"></i> Jangan Tertukar!</div>
                <p id="detailWarning" style="font-size:13px; color:var(--ink-dark); font-weight:600;">-</p>
            </div>

            <div>
                <div class="kamus-detail-kicker"><i class="ph-bold ph-pencil-line"></i> Latihan Buat Kalimatmu Sendiri</div>
                <textarea id="practiceTextarea" class="kamus-practice-area" placeholder="Tulis contoh kalimatmu sendiri di sini..."></textarea>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:8px; flex-wrap:wrap;">
                    <span style="font-size:11.5px; color:var(--muted);">Tersimpan otomatis di browser kamu</span>
                    <button type="button" id="btnSavePractice" class="kamus-pill-btn kamus-pill-btn--pink" style="padding:7px 14px; font-size:12.5px;">
                        <i class="ph-bold ph-floppy-disk"></i> Simpan Catatan
                    </button>
                </div>
            </div>

            <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px; padding-top:14px; border-top:2px solid rgba(30,27,24,0.12);">
                <button type="button" id="btnPrevWord" class="kamus-pill-btn kamus-pill-btn--white" style="padding:9px 18px;">← Sebelumnya</button>
                <button type="button" id="btnNextWord" class="kamus-pill-btn kamus-pill-btn--green" style="padding:9px 18px;">Berikutnya →</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal Kosakata Tersimpan -->
<div class="kamus-modal-backdrop" id="savedModal">
    <div class="kamus-modal-box">
        <div style="padding:16px 22px; background:var(--yellow1); border-bottom:2px solid var(--ink); display:flex; justify-content:space-between; align-items:center;">
            <h3 style="font-size:18px; font-weight:800;"><i class="ph-bold ph-bookmark-simple"></i> Kosakata Tersimpan</h3>
            <button type="button" id="btnCloseSavedTop" class="kamus-mini-btn" aria-label="Tutup">✕</button>
        </div>
        <div id="savedModalList" style="padding:18px 22px; overflow-y:auto; display:flex; flex-direction:column; gap:12px;"></div>
        <div style="padding:14px 22px; border-top:2px solid var(--ink); display:flex; justify-content:space-between; align-items:center;">
            <span id="savedModalSummary" style="font-size:13px; font-weight:700; color:var(--muted);">0 kosakata tersimpan</span>
            <button type="button" id="btnCloseSavedBottom" class="kamus-pill-btn kamus-pill-btn--yellow">Tutup</button>
        </div>
    </div>
</div>

<!-- Toast Notification -->
<div class="kamus-toast" id="toastNotification">
    <i class="ph-bold ph-check-circle" style="color:var(--green1);"></i>
    <span id="toastText">Berhasil!</span>
</div>

<script>
const allVocab = <?= json_encode($vocabRows, JSON_UNESCAPED_UNICODE) ?>;
let activeCat = <?= $initialCatId ?>;
let activeLevel = <?= $initialLevelId ?>;
let searchQuery = '';
let hafalanMode = false;
let selectedId = allVocab.length ? parseInt(allVocab[0].id, 10) : null;

const LS_MASTERED = 'vocabify_mastered_ids';
const LS_SAVED    = 'vocabify_saved_ids';
const LS_NOTES    = 'vocabify_practice_notes';

let masteredIds = JSON.parse(localStorage.getItem(LS_MASTERED) || '[]').map(Number);
let savedIds    = JSON.parse(localStorage.getItem(LS_SAVED) || '[]').map(Number);
let notesMap    = JSON.parse(localStorage.getItem(LS_NOTES) || '{}');

function showToast(msg) {
    const t = document.getElementById('toastNotification');
    document.getElementById('toastText').textContent = msg;
    t.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function speakText(text, lang = 'en-US') {
    if (!('speechSynthesis' in window)) {
        showToast('Browser tidak mendukung text-to-speech.');
        return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
}

function getFilteredList() {
    const q = searchQuery.trim().toLowerCase();
    return allVocab.filter(item => {
        if (activeCat && parseInt(item.category_id, 10) !== activeCat) return false;
        if (activeLevel && parseInt(item.difficulty_level_id, 10) !== activeLevel) return false;
        if (q) {
            const hay = `${item.word} ${item.translation} ${item.category_name} ${item.example_sentence}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
}

function levelBadgeClass(code) {
    if (code === 'easy') return 'kamus-badge-easy';
    if (code === 'medium') return 'kamus-badge-medium';
    return 'kamus-badge-hard';
}

function levelDotLabel(code, name) {
    if (code === 'easy') return `🟢 ${name}`;
    if (code === 'medium') return `🟡 ${name}`;
    return `🔴 ${name}`;
}

function updateMasteryUI() {
    const total = allVocab.length;
    const count = masteredIds.length;
    document.getElementById('masteryCounter').textContent = `${count}/${total}`;
    document.getElementById('masteryProgress').style.width = `${total ? Math.round((count / total) * 100) : 0}%`;
    document.getElementById('savedCountBadge').textContent = savedIds.length;
}

function syncFilterButtons() {
    document.querySelectorAll('#themeFilterList .kamus-theme-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.cat, 10) === activeCat);
    });
    document.querySelectorAll('.kamus-level-btn').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.level, 10) === activeLevel);
    });
}

function renderListAndDetail() {
    syncFilterButtons();
    updateMasteryUI();

    const filtered = getFilteredList();
    document.getElementById('showingCountLabel').textContent = `Menampilkan ${filtered.length} Kosakata`;

    if (filtered.length > 0 && !filtered.some(x => parseInt(x.id, 10) === selectedId)) {
        selectedId = parseInt(filtered[0].id, 10);
    }

    const container = document.getElementById('wordCardsContainer');
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = `<div class="kamus-card" style="text-align:center; padding:32px;">
            <p style="font-weight:800; margin-bottom:10px;">Kosakata tidak ditemukan.</p>
            <button type="button" class="kamus-pill-btn kamus-pill-btn--yellow" onclick="resetAllFilters()">Tampilkan Semua</button>
        </div>`;
        return;
    }

    filtered.forEach(item => {
        const id = parseInt(item.id, 10);
        const isSelected = id === selectedId;
        const isMastered = masteredIds.includes(id);
        const isSaved    = savedIds.includes(id);

        const card = document.createElement('div');
        card.className = 'kamus-word-card' + (isSelected ? ' active' : '');
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                    <div style="font-size:17px; font-weight:800; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <span>${item.word}</span>
                        ${isMastered ? '<span class="kamus-hafal-tag">✓ Hafal</span>' : ''}
                    </div>
                    <div style="font-family:ui-monospace, monospace; font-size:12px; color:var(--muted); margin:2px 0 8px;">${item.phonetic || ''} • ${item.part_of_speech || 'noun'}</div>
                </div>
                <div style="display:inline-flex; gap:6px; flex-shrink:0;">
                    <button type="button" class="kamus-mini-btn btn-quick-audio" title="Dengar Pengucapan US"><i class="ph-bold ph-speaker-high"></i></button>
                    <button type="button" class="kamus-mini-btn btn-quick-save ${isSaved ? 'saved' : ''}" title="Simpan Kosakata"><i class="ph-bold ph-bookmark-simple"></i></button>
                </div>
            </div>
            <div class="word-card-meaning ${hafalanMode ? 'blur-hafalan' : ''}" style="font-size:13.5px; font-weight:600; margin-bottom:10px;">${item.translation}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="kamus-badge-theme">${item.category_name}</span>
                <span class="${levelBadgeClass(item.level_code)}">${levelDotLabel(item.level_code, item.level_name)}</span>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-quick-audio')) {
                e.stopPropagation();
                speakText(item.word, window.vocabifyGetAccent ? window.vocabifyGetAccent() : 'en-US');
                return;
            }
            if (e.target.closest('.btn-quick-save')) {
                e.stopPropagation();
                toggleSaved(id);
                return;
            }
            if (hafalanMode && e.target.classList.contains('blur-hafalan')) {
                e.target.classList.toggle('revealed');
            }
            selectedId = id;
            renderListAndDetail();
        });

        container.appendChild(card);
    });

    const activeItem = filtered.find(x => parseInt(x.id, 10) === selectedId) || filtered[0];
    renderDetail(activeItem, filtered);
}

function renderDetail(item, filtered) {
    const id = parseInt(item.id, 10);
    const isMastered = masteredIds.includes(id);
    const isSaved    = savedIds.includes(id);

    document.getElementById('detailBadgesLeft').innerHTML = `
        <span class="kamus-badge-theme" style="background:var(--pink1); font-weight:800;">${item.category_name}</span>
        <span class="${levelBadgeClass(item.level_code)}">${levelDotLabel(item.level_code, item.level_name)}</span>
    `;

    const mBtn = document.getElementById('btnToggleMastered');
    mBtn.className = 'kamus-pill-btn ' + (isMastered ? 'kamus-pill-btn--green' : 'kamus-pill-btn--white');
    document.getElementById('masteredBtnText').textContent = isMastered ? 'Dikuasai!' : 'Tandai Hafal';

    const sBtn = document.getElementById('btnToggleBookmark');
    sBtn.className = 'kamus-pill-btn ' + (isSaved ? 'kamus-pill-btn--pink-soft' : 'kamus-pill-btn--white');
    document.getElementById('bookmarkBtnText').textContent = isSaved ? 'Tersimpan' : 'Simpan';

    document.getElementById('detailWordTitle').textContent = item.word;
    document.getElementById('detailPosTag').textContent = item.part_of_speech_id || item.part_of_speech || 'noun';
    document.getElementById('detailIpaText').textContent = item.phonetic || '';

    const meaningEl = document.getElementById('detailMeaning');
    meaningEl.textContent = item.translation;
    meaningEl.className = hafalanMode ? 'blur-hafalan' : '';
    document.getElementById('peekHint').style.display = hafalanMode ? 'inline' : 'none';

    document.getElementById('detailNuance').textContent = item.nuance || '';
    document.getElementById('detailExampleEn').textContent = `“${item.example_sentence || ''}”`;

    const exIdEl = document.getElementById('detailExampleId');
    exIdEl.textContent = item.example_translation || '';
    exIdEl.className = hafalanMode ? 'blur-hafalan' : '';

    const synWrap = document.getElementById('detailSynonyms');
    synWrap.innerHTML = '';
    (item.synonyms || []).forEach(s => {
        const chip = document.createElement('span');
        chip.className = 'kamus-synonym-chip';
        chip.textContent = s;
        synWrap.appendChild(chip);
    });

    document.getElementById('detailWarning').textContent = item.warning || '';

    const noteEl = document.getElementById('practiceTextarea');
    noteEl.placeholder = `Tulis contoh kalimatmu dengan '${item.word}' di sini...`;
    noteEl.value = notesMap[id] || '';

    const curIdx = filtered.findIndex(x => parseInt(x.id, 10) === id);
    document.getElementById('btnPrevWord').disabled = curIdx <= 0;
    document.getElementById('btnNextWord').disabled = curIdx >= filtered.length - 1;
}

function toggleMastered(id) {
    if (masteredIds.includes(id)) {
        masteredIds = masteredIds.filter(x => x !== id);
        showToast('Status hafal dihapus.');
    } else {
        masteredIds.push(id);
        showToast('Mantap! Kosakata ditandai dikuasai.');
    }
    localStorage.setItem(LS_MASTERED, JSON.stringify(masteredIds));
    renderListAndDetail();
}

function toggleSaved(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter(x => x !== id);
        showToast('Dihapus dari daftar tersimpan.');
    } else {
        savedIds.push(id);
        showToast('Kosakata disimpan ke bookmark!');
    }
    localStorage.setItem(LS_SAVED, JSON.stringify(savedIds));
    renderListAndDetail();
}

function resetAllFilters() {
    activeCat = 0;
    activeLevel = 0;
    searchQuery = '';
    document.getElementById('kamusSearch').value = '';
    renderListAndDetail();
    showToast('Semua filter di-reset!');
}

function renderSavedModal() {
    const listEl = document.getElementById('savedModalList');
    const savedItems = allVocab.filter(v => savedIds.includes(parseInt(v.id, 10)));
    document.getElementById('savedModalSummary').textContent = `${savedItems.length} kosakata tersimpan`;

    if (savedItems.length === 0) {
        listEl.innerHTML = '<p style="text-align:center; padding:24px; color:var(--muted); font-weight:700;">Belum ada kosakata yang disimpan. Klik ikon bookmark pada kartu kosakata!</p>';
        return;
    }

    listEl.innerHTML = '';
    savedItems.forEach(item => {
        const id = parseInt(item.id, 10);
        const row = document.createElement('div');
        row.style.cssText = 'border:2px solid var(--ink); border-radius:16px; padding:14px; background:var(--bg-cream); box-shadow:2px 2px 0 var(--ink);';
        row.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                <div>
                    <div style="font-size:17px; font-weight:800;">${item.word} <span class="kamus-badge-theme" style="margin-left:6px;">${item.category_name}</span></div>
                    <div style="font-size:13.5px; color:var(--muted); font-weight:600; margin-top:4px;">${item.translation}</div>
                </div>
                <div style="display:flex; gap:6px;">
                    <button type="button" class="kamus-pill-btn kamus-pill-btn--yellow" style="padding:5px 10px; font-size:12px;" onclick="speakText('${item.word.replace(/'/g, "\\'")}', 'en-US')"><i class="ph-bold ph-speaker-high"></i> Dengar</button>
                    <button type="button" class="kamus-mini-btn" style="background:var(--pink-pale);" title="Hapus dari Tersimpan" onclick="removeSavedFromModal(${id})"><i class="ph-bold ph-trash"></i></button>
                </div>
            </div>
        `;
        listEl.appendChild(row);
    });
}

function removeSavedFromModal(id) {
    savedIds = savedIds.filter(x => x !== id);
    localStorage.setItem(LS_SAVED, JSON.stringify(savedIds));
    renderSavedModal();
    renderListAndDetail();
}

document.querySelectorAll('#themeFilterList .kamus-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activeCat = parseInt(btn.dataset.cat, 10);
        renderListAndDetail();
    });
});

document.querySelectorAll('.kamus-level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activeLevel = parseInt(btn.dataset.level, 10);
        renderListAndDetail();
    });
});

document.getElementById('kamusSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderListAndDetail();
});

document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        document.getElementById('kamusSearch').focus();
    }
});

document.getElementById('btnToggleHafalan').addEventListener('click', () => {
    hafalanMode = !hafalanMode;
    const btn = document.getElementById('btnToggleHafalan');
    btn.className = 'kamus-pill-btn ' + (hafalanMode ? 'kamus-pill-btn--yellow' : 'kamus-pill-btn--pink-soft');
    document.getElementById('hafalanLabel').textContent = hafalanMode ? 'Mode Hafalan: ON' : 'Mode Hafalan: OFF';
    renderListAndDetail();
    showToast(hafalanMode ? 'Mode Hafalan aktif! Arti kata diburamkan.' : 'Mode Hafalan dimatikan.');
});

document.getElementById('detailMeaning').addEventListener('click', function() {
    if (hafalanMode) this.classList.toggle('revealed');
});
document.getElementById('detailExampleId').addEventListener('click', function() {
    if (hafalanMode) this.classList.toggle('revealed');
});

document.getElementById('btnResetFilters').addEventListener('click', resetAllFilters);
document.getElementById('btnToggleMastered').addEventListener('click', () => selectedId && toggleMastered(selectedId));
document.getElementById('btnToggleBookmark').addEventListener('click', () => selectedId && toggleSaved(selectedId));

document.getElementById('btnSpeakUS').addEventListener('click', () => {
    const item = allVocab.find(v => parseInt(v.id, 10) === selectedId);
    if (item) speakText(item.word, 'en-US');
});
document.getElementById('btnSpeakUK').addEventListener('click', () => {
    const item = allVocab.find(v => parseInt(v.id, 10) === selectedId);
    if (item) speakText(item.word, 'en-GB');
});
document.getElementById('btnSpeakExample').addEventListener('click', () => {
    const item = allVocab.find(v => parseInt(v.id, 10) === selectedId);
    if (item) speakText(item.example_sentence, window.vocabifyGetAccent ? window.vocabifyGetAccent() : 'en-US');
});

document.getElementById('btnSavePractice').addEventListener('click', () => {
    if (!selectedId) return;
    notesMap[selectedId] = document.getElementById('practiceTextarea').value;
    localStorage.setItem(LS_NOTES, JSON.stringify(notesMap));
    showToast('Catatan kalimat berhasil disimpan!');
});

document.getElementById('btnPrevWord').addEventListener('click', () => {
    const filtered = getFilteredList();
    const curIdx = filtered.findIndex(x => parseInt(x.id, 10) === selectedId);
    if (curIdx > 0) {
        selectedId = parseInt(filtered[curIdx - 1].id, 10);
        renderListAndDetail();
    }
});
document.getElementById('btnNextWord').addEventListener('click', () => {
    const filtered = getFilteredList();
    const curIdx = filtered.findIndex(x => parseInt(x.id, 10) === selectedId);
    if (curIdx < filtered.length - 1) {
        selectedId = parseInt(filtered[curIdx + 1].id, 10);
        renderListAndDetail();
    }
});

document.getElementById('btnOpenSaved').addEventListener('click', () => {
    renderSavedModal();
    document.getElementById('savedModal').classList.add('open');
});
document.getElementById('btnCloseSavedTop').addEventListener('click', () => document.getElementById('savedModal').classList.remove('open'));
document.getElementById('btnCloseSavedBottom').addEventListener('click', () => document.getElementById('savedModal').classList.remove('open'));
document.getElementById('savedModal').addEventListener('click', (e) => {
    if (e.target.id === 'savedModal') e.target.classList.remove('open');
});

renderListAndDetail();
</script>

<?php
renderAppShellEnd();
