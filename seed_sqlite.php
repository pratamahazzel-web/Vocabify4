<?php
function seedSqliteData(PDO $pdo): void {
    // 1. Difficulty Levels
    $levels = [
        [1, 'Mudah', 'easy', 'Kosakata dasar', 1],
        [2, 'Sedang', 'medium', 'Kosakata sehari-hari', 2],
        [3, 'Sulit', 'hard', 'Kosakata lanjutan', 3],
    ];
    $stmt = $pdo->prepare("INSERT INTO difficulty_levels (id, level_name, code, description, sort_order) VALUES (?, ?, ?, ?, ?)");
    foreach ($levels as $l) $stmt->execute($l);

    // 2. Categories
    $categories = [
        [1, 'Kehidupan sehari-hari', 'kehidupan-sehari-hari', 'Aktivitas, benda, dan kebiasaan', 'sun'],
        [2, 'Makanan & minuman', 'makanan-minuman', 'Rasa, bahan, dan menu', 'utensils'],
        [3, 'Sekolah & belajar', 'sekolah-belajar', 'Kelas, alat tulis, dan pelajaran', 'book-open'],
        [4, 'Perjalanan', 'perjalanan', 'Tempat, transportasi, dan arah', 'map-pin'],
    ];
    $stmt = $pdo->prepare("INSERT INTO categories (id, name, slug, description, icon) VALUES (?, ?, ?, ?, ?)");
    foreach ($categories as $c) $stmt->execute($c);

    // 3. Demo User (username: nabilah / password: password123)
    $hash = password_hash('password123', PASSWORD_DEFAULT);
    $pdo->prepare("INSERT INTO users (id, username, email, password, full_name) VALUES (1, 'nabilah', 'nabilah@vocabify.id', ?, 'Nabilah A.')")->execute([$hash]);

    // 4. Vocabularies (rich set across categories & difficulty levels)
    $vocabs = [
        // Cat 1 - Mudah (Exact 10 words from Figma)
        [1, 1, 'Activity', 'Aktivitas', 'noun', 'kata benda', '/ækˈtɪv.ə.ti/', 'Swimming is my favorite activity.', 'Berenang adalah aktivitas favoritku.'],
        [1, 1, 'Breakfast', 'Sarapan', 'noun', 'kata benda', '/ˈbrek.fəst/', 'I eat eggs for breakfast every day.', 'Saya makan telur untuk sarapan setiap hari.'],
        [1, 1, 'Habit', 'Kebiasaan', 'noun', 'kata benda', '/ˈhæb.ɪt/', 'Reading is a good habit.', 'Membaca adalah kebiasaan yang baik.'],
        [1, 1, 'Journey', 'Perjalanan', 'noun', 'kata benda', '/ˈdʒɜː.ni/', 'Life is a long and exciting journey.', 'Hidup adalah perjalanan yang panjang dan seru.'],
        [1, 1, 'Leisure', 'Waktu luang', 'noun', 'kata benda', '/ˈleʒ.ər/', 'She paints during her leisure time.', 'Dia melukis di waktu luangnya.'],
        [1, 1, 'Morning', 'Pagi', 'noun', 'kata benda', '/ˈmɔː.nɪŋ/', 'The morning air feels so fresh.', 'Udara pagi terasa sangat segar.'],
        [1, 1, 'Routine', 'Rutinitas', 'noun', 'kata benda', '/ruːˈtiːn/', 'Exercise is part of my daily routine.', 'Olahraga adalah bagian dari rutinitasku.'],
        [1, 1, 'Schedule', 'Jadwal', 'noun', 'kata benda', '/ˈʃed.juːl/', 'Let me check my schedule first.', 'Biarkan saya memeriksa jadwal saya dulu.'],
        [1, 1, 'Task', 'Tugas', 'noun', 'kata benda', '/tɑːsk/', 'She finished every task on time.', 'Dia menyelesaikan setiap tugas tepat waktu.'],
        [1, 1, 'Weekend', 'Akhir pekan', 'noun', 'kata benda', '/ˌwiːkˈend/', 'We are going camping this weekend.', 'Kami akan pergi berkemah akhir pekan ini.'],

        // Cat 1 - Sedang
        [1, 2, 'Errand', 'Urusan singkat', 'noun', 'kata benda', '/ˈer.ənd/', 'I need to run a quick errand at the bank.', 'Saya perlu mengurus keperluan sebentar di bank.'],
        [1, 2, 'Chores', 'Pekerjaan rumah', 'noun', 'kata benda', '/tʃɔːrz/', 'Kids help with household chores on Sunday.', 'Anak-anak membantu pekerjaan rumah di hari Minggu.'],
        [1, 2, 'Tidy', 'Rapi', 'adjective', 'kata sifat', '/ˈtaɪ.di/', 'Keep your study desk clean and tidy.', 'Jaga meja belajarmu tetap bersih dan rapi.'],
        [1, 2, 'Commute', 'Perjalanan rutin', 'verb', 'kata kerja', '/kəˈmjuːt/', 'Many workers commute by train every morning.', 'Banyak pekerja bepergian dengan kereta setiap pagi.'],
        [1, 2, 'Grocery', 'Belanjaan harian', 'noun', 'kata benda', '/ˈɡrəʊ.sər.i/', 'We bought fresh vegetables at the grocery store.', 'Kami membeli sayuran segar di toko kelontong.'],

        // Cat 1 - Sulit
        [1, 3, 'Resilient', 'Tangguh', 'adjective', 'kata sifat', '/rɪˈzɪl.jənt/', 'She stayed resilient through every challenge.', 'Dia tetap tangguh menghadapi setiap tantangan.'],
        [1, 3, 'Consistent', 'Konsisten', 'adjective', 'kata sifat', '/kənˈsɪs.tənt/', 'Consistent practice leads to mastery.', 'Latihan yang konsisten membawa penguasaan.'],
        [1, 3, 'Procrastinate', 'Menunda-nunda', 'verb', 'kata kerja', '/prəˈkræs.tɪ.neɪt/', 'Do not procrastinate when deadlines are near.', 'Jangan menunda-nunda ketika tenggat waktu dekat.'],
        [1, 3, 'Prioritize', 'Memprioritaskan', 'verb', 'kata kerja', '/praɪˈɒr.ə.taɪz/', 'Learn to prioritize important tasks first.', 'Belajarlah memprioritaskan tugas penting terlebih dahulu.'],

        // Cat 2 - Makanan & minuman
        [2, 1, 'Bread', 'Roti', 'noun', 'kata benda', '/bred/', 'Fresh bread smells wonderful.', 'Roti segar beraroma sangat harum.'],
        [2, 1, 'Delicious', 'Lezat', 'adjective', 'kata sifat', '/dɪˈlɪʃ.əs/', 'This homemade soup is delicious.', 'Sup buatan rumah ini lezat.'],
        [2, 1, 'Beverage', 'Minuman', 'noun', 'kata benda', '/ˈbev.ər.ɪdʒ/', 'Tea is a popular warm beverage.', 'Teh adalah minuman hangat yang populer.'],
        [2, 1, 'Sweet', 'Manis', 'adjective', 'kata sifat', '/swiːt/', 'This mango tastes very sweet.', 'Mangga ini rasanya sangat manis.'],
        [2, 1, 'Spoon', 'Sendok', 'noun', 'kata benda', '/spuːn/', 'Stir the coffee gently with a spoon.', 'Aduk kopi perlahan dengan sendok.'],
        [2, 2, 'Ingredient', 'Bahan masakan', 'noun', 'kata benda', '/ɪnˈɡriː.di.ənt/', 'Garlic is an essential ingredient here.', 'Bawang putih adalah bahan penting di sini.'],
        [2, 2, 'Savory', 'Gurih', 'adjective', 'kata sifat', '/ˈseɪ.vər.i/', 'I prefer savory snacks over sweet ones.', 'Saya lebih suka camilan gurih daripada manis.'],
        [2, 2, 'Recipe', 'Resep masakan', 'noun', 'kata benda', '/ˈres.ɪ.pi/', 'Grandma shared her secret cake recipe.', 'Nenek membagikan resep kue rahasianya.'],
        [2, 3, 'Appetizer', 'Hidangan pembuka', 'noun', 'kata benda', '/ˈæp.ə.taɪ.zər/', 'We ordered garlic bread as an appetizer.', 'Kami memesan roti bawang sebagai hidangan pembuka.'],
        [2, 3, 'Cuisine', 'Masakan khas', 'noun', 'kata benda', '/kwɪˈziːn/', 'Indonesian cuisine is rich in spices.', 'Masakan khas Indonesia kaya akan rempah.'],

        // Cat 3 - Sekolah & belajar
        [3, 1, 'Notebook', 'Buku catatan', 'noun', 'kata benda', '/ˈnəʊt.bʊk/', 'Write the new words in your notebook.', 'Tulis kata-kata baru di buku catatanmu.'],
        [3, 1, 'Library', 'Perpustakaan', 'noun', 'kata benda', '/ˈlaɪ.brər.i/', 'We study quietly in the library.', 'Kami belajar dengan tenang di perpustakaan.'],
        [3, 1, 'Homework', 'Pekerjaan rumah', 'noun', 'kata benda', '/ˈhəʊm.wɜːk/', 'Did you finish your English homework?', 'Apakah kamu sudah menyelesaikan PR bahasa Inggrismu?'],
        [3, 1, 'Teacher', 'Guru', 'noun', 'kata benda', '/ˈtiː.tʃər/', 'Our English teacher is very patient.', 'Guru bahasa Inggris kami sangat sabar.'],
        [3, 2, 'Curriculum', 'Kurikulum', 'noun', 'kata benda', '/kəˈrɪk.jə.ləm/', 'Coding is now part of the school curriculum.', 'Koding kini bagian dari kurikulum sekolah.'],
        [3, 2, 'Assignment', 'Tugas kuliah/sekolah', 'noun', 'kata benda', '/əˈsaɪn.mənt/', 'Submit your assignment before Friday.', 'Kumpulkan tugasmu sebelum hari Jumat.'],
        [3, 3, 'Comprehension', 'Pemahaman', 'noun', 'kata benda', '/ˌkɒm.prɪˈhen.ʃən/', 'Reading aloud improves comprehension.', 'Membaca dengan suara keras meningkatkan pemahaman.'],
        [3, 3, 'Scholarship', 'Beasiswa', 'noun', 'kata benda', '/ˈskɒl.ə.ʃɪp/', 'She earned a full scholarship abroad.', 'Dia meraih beasiswa penuh ke luar negeri.'],

        // Cat 4 - Perjalanan
        [4, 1, 'Ticket', 'Tiket', 'noun', 'kata benda', '/ˈtɪk.ɪt/', 'Keep your train ticket in your pocket.', 'Simpan tiket keretamu di saku.'],
        [4, 1, 'Airport', 'Bandara', 'noun', 'kata benda', '/ˈeə.pɔːt/', 'We arrived at the airport two hours early.', 'Kami tiba di bandara dua jam lebih awal.'],
        [4, 1, 'Luggage', 'Bagasi / Koper', 'noun', 'kata benda', '/ˈlʌɡ.ɪdʒ/', 'Pack your luggage the night before.', 'Kemas kopermu malam sebelumnya.'],
        [4, 2, 'Itinerary', 'Rencana perjalanan', 'noun', 'kata benda', '/aɪˈtɪn.ər.ər.i/', 'Our travel itinerary includes three cities.', 'Rencana perjalanan kami mencakup tiga kota.'],
        [4, 2, 'Departure', 'Keberangkatan', 'noun', 'kata benda', '/dɪˈpɑː.tʃər/', 'Check the departure gate on the screen.', 'Periksa gerbang keberangkatan di layar.'],
        [4, 3, 'Destination', 'Tujuan wisata', 'noun', 'kata benda', '/ˌdes.tɪˈneɪ.ʃən/', 'Bali is a famous holiday destination.', 'Bali adalah destinasi liburan yang terkenal.'],
        [4, 3, 'Expedition', 'Ekspedisi', 'noun', 'kata benda', '/ˌek.spəˈdɪʃ.ən/', 'They joined a scientific expedition.', 'Mereka mengikuti ekspedisi ilmiah.'],
    ];

    $vStmt = $pdo->prepare("INSERT INTO vocabularies (category_id, difficulty_level_id, word, translation, part_of_speech, part_of_speech_id, phonetic, example_sentence, example_translation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $qStmt = $pdo->prepare("INSERT INTO quiz_questions (category_id, difficulty_level_id, vocabulary_id, word_label, question, example_context, explanation) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $oStmt = $pdo->prepare("INSERT INTO quiz_options (quiz_question_id, option_text, is_correct) VALUES (?, ?, ?)");
    $cStmt = $pdo->prepare("INSERT INTO cloze_questions (category_id, difficulty_level_id, vocabulary_id, sentence_with_blank, clue, correct_answer, explanation) VALUES (?, ?, ?, ?, ?, ?, ?)");

    // Build distractor pool from all translations
    $allTranslations = array_column($vocabs, 3);

    foreach ($vocabs as $idx => $v) {
        $vStmt->execute($v);
        $vocabId = (int) $pdo->lastInsertId();

        [$catId, $diffId, $word, $trans, $pos, $posId, $phon, $exEn, $exId] = $v;

        // Auto-create a Quiz Question for every single vocabulary item
        $qStmt->execute([
            $catId,
            $diffId,
            $vocabId,
            $word,
            'Apa arti kata “' . strtolower($word) . '” dalam bahasa Indonesia?',
            '“' . $exEn . '”',
            $word . ' berarti ' . strtolower($trans) . '. (' . $exId . ')'
        ]);
        $qId = (int) $pdo->lastInsertId();

        // Pick 3 distinct wrong options
        $wrongPool = array_values(array_filter(array_unique($allTranslations), fn($t) => $t !== $trans));
        shuffle($wrongPool);
        $options = [
            [$trans, 1],
            [$wrongPool[0], 0],
            [$wrongPool[1], 0],
            [$wrongPool[2], 0],
        ];
        // Keep Habit's exact order from Figma ("Kebiasaan", "Perjalanan", "Pekerjaan", "Kesempatan")
        if ($word === 'Habit') {
            $options = [
                ['Kebiasaan', 1],
                ['Perjalanan', 0],
                ['Pekerjaan', 0],
                ['Kesempatan', 0],
            ];
        } else {
            shuffle($options);
        }
        foreach ($options as $opt) {
            $oStmt->execute([$qId, $opt[0], $opt[1]]);
        }

        // Auto-create a Cloze Question for every vocabulary item
        $blanked = preg_replace('/\b' . preg_quote($word, '/') . '\b/i', '_____', $exEn);
        if ($word === 'Habit') {
            $blanked = "I read a book every night.\nReading is my daily _____.";
            $clue = 'sesuatu yang dilakukan berulang kali.';
            $exp  = 'Habit berarti kebiasaan. Kalimat lengkap: Reading is my daily habit.';
        } else {
            if ($blanked === $exEn) {
                $blanked = $exEn . ' (' . str_repeat('_', strlen($word)) . ')';
            }
            $clue = strtolower($trans) . ' (' . $posId . ').';
            $exp  = $word . ' berarti ' . strtolower($trans) . '. Kalimat lengkap: ' . $exEn;
        }
        $cStmt->execute([
            $catId,
            $diffId,
            $vocabId,
            $blanked,
            $clue,
            strtolower($word),
            $exp
        ]);
    }

    // 5. Sample Results for Demo User
    $pdo->prepare("INSERT INTO quiz_results (user_id, category_id, difficulty_level_id, total_questions, correct_answers, wrong_answers, score, duration_seconds) VALUES (1, 1, 1, 10, 8, 2, 80, 272)")->execute();
    $pdo->prepare("INSERT INTO cloze_results (user_id, category_id, difficulty_level_id, total_questions, correct_answers, wrong_answers, score, duration_seconds) VALUES (1, 1, 1, 5, 5, 0, 100, 145)")->execute();
}
