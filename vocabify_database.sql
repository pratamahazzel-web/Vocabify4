-- =====================================================================
-- DATABASE: Vocabify (English Vocabulary Learning Platform)
-- DESKRIPSI: Skema database relasional + data lengkap siap import ke
--            MySQL / MariaDB pada hosting (phpMyAdmin / cPanel / CLI).
-- CATATAN HOSTING:
--   File ini sengaja tidak menyertakan CREATE DATABASE / USE agar dapat
--   langsung di-import ke database yang sudah dibuat di panel hosting.
--   (Untuk XAMPP lokal: buat database "vocabify_db" dulu di phpMyAdmin,
--    lalu pilih database tersebut dan klik Import).
-- =====================================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `cloze_results`;
DROP TABLE IF EXISTS `quiz_results`;
DROP TABLE IF EXISTS `cloze_questions`;
DROP TABLE IF EXISTS `quiz_options`;
DROP TABLE IF EXISTS `quiz_questions`;
DROP TABLE IF EXISTS `vocabularies`;
DROP TABLE IF EXISTS `difficulty_levels`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. Tabel Pengguna (Khusus Login & Simpan Progres Kuis)
CREATE TABLE `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(100) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY `uq_users_username` (`username`),
    UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Tabel Kategori
CREATE TABLE `categories` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(80) NOT NULL,
    `slug` VARCHAR(80) NOT NULL,
    `description` VARCHAR(160) NULL,
    `icon` VARCHAR(100) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY `uq_categories_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabel Tingkat Kesulitan
CREATE TABLE `difficulty_levels` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `level_name` VARCHAR(30) NOT NULL,
    `code` VARCHAR(20) NOT NULL,
    `description` VARCHAR(120) NULL,
    `sort_order` INT DEFAULT 1,
    UNIQUE KEY `uq_difficulty_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabel Bank Kosakata (Kamus & Flashcard)
CREATE TABLE `vocabularies` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `category_id` INT NOT NULL,
    `difficulty_level_id` INT NOT NULL,
    `word` VARCHAR(100) NOT NULL,
    `translation` VARCHAR(150) NOT NULL,
    `part_of_speech` VARCHAR(30) NULL,
    `part_of_speech_id` VARCHAR(50) NULL,
    `phonetic` VARCHAR(100) NULL,
    `example_sentence` TEXT NULL,
    `example_translation` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    KEY `idx_word` (`word`),
    KEY `idx_cat_diff` (`category_id`, `difficulty_level_id`),
    CONSTRAINT `fk_vocab_category` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_vocab_level` FOREIGN KEY (`difficulty_level_id`) REFERENCES `difficulty_levels`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabel Soal Kuis Pilihan Ganda
CREATE TABLE `quiz_questions` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `category_id` INT NOT NULL,
    `difficulty_level_id` INT NOT NULL,
    `vocabulary_id` INT NULL,
    `word_label` VARCHAR(100) NULL,
    `question` TEXT NOT NULL,
    `example_context` TEXT NULL,
    `explanation` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_quiz_category` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_quiz_level` FOREIGN KEY (`difficulty_level_id`) REFERENCES `difficulty_levels`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_quiz_vocab` FOREIGN KEY (`vocabulary_id`) REFERENCES `vocabularies`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tabel Opsi Jawaban Kuis
CREATE TABLE `quiz_options` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `quiz_question_id` INT NOT NULL,
    `option_text` VARCHAR(255) NOT NULL,
    `is_correct` TINYINT(1) DEFAULT 0,
    CONSTRAINT `fk_option_question` FOREIGN KEY (`quiz_question_id`) REFERENCES `quiz_questions`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Tabel Soal Kata Rumpang
CREATE TABLE `cloze_questions` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `category_id` INT NOT NULL,
    `difficulty_level_id` INT NOT NULL,
    `vocabulary_id` INT NULL,
    `sentence_with_blank` TEXT NOT NULL,
    `clue` VARCHAR(200) NULL,
    `correct_answer` VARCHAR(100) NOT NULL,
    `explanation` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_cloze_category` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_cloze_level` FOREIGN KEY (`difficulty_level_id`) REFERENCES `difficulty_levels`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_cloze_vocab` FOREIGN KEY (`vocabulary_id`) REFERENCES `vocabularies`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Tabel Progres Hasil Quiz
CREATE TABLE `quiz_results` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `category_id` INT NOT NULL,
    `difficulty_level_id` INT NOT NULL,
    `total_questions` INT NOT NULL,
    `correct_answers` INT NOT NULL,
    `wrong_answers` INT NOT NULL,
    `score` INT NOT NULL,
    `duration_seconds` INT DEFAULT 0,
    `completed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    KEY `idx_user_quiz` (`user_id`, `completed_at`),
    CONSTRAINT `fk_qr_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_qr_category` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_qr_level` FOREIGN KEY (`difficulty_level_id`) REFERENCES `difficulty_levels`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Tabel Progres Hasil Kata Rumpang
CREATE TABLE `cloze_results` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `category_id` INT NOT NULL,
    `difficulty_level_id` INT NOT NULL,
    `total_questions` INT NOT NULL,
    `correct_answers` INT NOT NULL,
    `wrong_answers` INT NOT NULL DEFAULT 0,
    `score` INT NOT NULL,
    `duration_seconds` INT DEFAULT 0,
    `completed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    KEY `idx_user_cloze` (`user_id`, `completed_at`),
    CONSTRAINT `fk_cr_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_cr_category` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_cr_level` FOREIGN KEY (`difficulty_level_id`) REFERENCES `difficulty_levels`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA
-- =====================================================================
INSERT INTO `difficulty_levels` (`id`, `level_name`, `code`, `description`, `sort_order`) VALUES
(1, 'Mudah', 'easy', 'Kosakata dasar', 1),
(2, 'Sedang', 'medium', 'Kosakata sehari-hari', 2),
(3, 'Sulit', 'hard', 'Kosakata lanjutan', 3);

INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `icon`) VALUES
(1, 'Kehidupan sehari-hari', 'kehidupan-sehari-hari', 'Aktivitas, benda, dan kebiasaan', 'sun'),
(2, 'Makanan & minuman', 'makanan-minuman', 'Rasa, bahan, dan menu', 'utensils'),
(3, 'Sekolah & belajar', 'sekolah-belajar', 'Kelas, alat tulis, dan pelajaran', 'book-open'),
(4, 'Perjalanan', 'perjalanan', 'Tempat, transportasi, dan arah', 'map-pin');

-- Akun Demo (username: nabilah | password: password123)
INSERT INTO `users` (`id`, `username`, `email`, `password`, `full_name`) VALUES
(1, 'nabilah', 'nabilah@vocabify.id', '$2y$10$GDSMHck7pvLJKmgJuZpowO7BkoeTBYiOYzyGFAkobP2WgrRnV7uCm', 'Nabilah A.');

INSERT INTO `vocabularies` (`id`, `category_id`, `difficulty_level_id`, `word`, `translation`, `part_of_speech`, `part_of_speech_id`, `phonetic`, `example_sentence`, `example_translation`) VALUES
(1, 1, 1, 'Activity', 'Aktivitas', 'noun', 'kata benda', '/ækˈtɪv.ə.ti/', 'Swimming is my favorite activity.', 'Berenang adalah aktivitas favoritku.'),
(2, 1, 1, 'Breakfast', 'Sarapan', 'noun', 'kata benda', '/ˈbrek.fəst/', 'I eat eggs for breakfast every day.', 'Saya makan telur untuk sarapan setiap hari.'),
(3, 1, 1, 'Habit', 'Kebiasaan', 'noun', 'kata benda', '/ˈhæb.ɪt/', 'Reading is a good habit.', 'Membaca adalah kebiasaan yang baik.'),
(4, 1, 1, 'Journey', 'Perjalanan', 'noun', 'kata benda', '/ˈdʒɜː.ni/', 'Life is a long and exciting journey.', 'Hidup adalah perjalanan yang panjang dan seru.'),
(5, 1, 1, 'Leisure', 'Waktu luang', 'noun', 'kata benda', '/ˈleʒ.ər/', 'She paints during her leisure time.', 'Dia melukis di waktu luangnya.'),
(6, 1, 1, 'Morning', 'Pagi', 'noun', 'kata benda', '/ˈmɔː.nɪŋ/', 'The morning air feels so fresh.', 'Udara pagi terasa sangat segar.'),
(7, 1, 1, 'Routine', 'Rutinitas', 'noun', 'kata benda', '/ruːˈtiːn/', 'Exercise is part of my daily routine.', 'Olahraga adalah bagian dari rutinitasku.'),
(8, 1, 1, 'Schedule', 'Jadwal', 'noun', 'kata benda', '/ˈʃed.juːl/', 'Let me check my schedule first.', 'Biarkan saya memeriksa jadwal saya dulu.'),
(9, 1, 1, 'Task', 'Tugas', 'noun', 'kata benda', '/tɑːsk/', 'She finished every task on time.', 'Dia menyelesaikan setiap tugas tepat waktu.'),
(10, 1, 1, 'Weekend', 'Akhir pekan', 'noun', 'kata benda', '/ˌwiːkˈend/', 'We are going camping this weekend.', 'Kami akan pergi berkemah akhir pekan ini.'),
(11, 1, 2, 'Errand', 'Urusan singkat', 'noun', 'kata benda', '/ˈer.ənd/', 'I need to run a quick errand at the bank.', 'Saya perlu mengurus keperluan sebentar di bank.'),
(12, 1, 2, 'Chores', 'Pekerjaan rumah', 'noun', 'kata benda', '/tʃɔːrz/', 'Kids help with household chores on Sunday.', 'Anak-anak membantu pekerjaan rumah di hari Minggu.'),
(13, 1, 2, 'Tidy', 'Rapi', 'adjective', 'kata sifat', '/ˈtaɪ.di/', 'Keep your study desk clean and tidy.', 'Jaga meja belajarmu tetap bersih dan rapi.'),
(14, 1, 2, 'Commute', 'Perjalanan rutin', 'verb', 'kata kerja', '/kəˈmjuːt/', 'Many workers commute by train every morning.', 'Banyak pekerja bepergian dengan kereta setiap pagi.'),
(15, 1, 2, 'Grocery', 'Belanjaan harian', 'noun', 'kata benda', '/ˈɡrəʊ.sər.i/', 'We bought fresh vegetables at the grocery store.', 'Kami membeli sayuran segar di toko kelontong.'),
(16, 1, 3, 'Resilient', 'Tangguh', 'adjective', 'kata sifat', '/rɪˈzɪl.jənt/', 'She stayed resilient through every challenge.', 'Dia tetap tangguh menghadapi setiap tantangan.'),
(17, 1, 3, 'Consistent', 'Konsisten', 'adjective', 'kata sifat', '/kənˈsɪs.tənt/', 'Consistent practice leads to mastery.', 'Latihan yang konsisten membawa penguasaan.'),
(18, 1, 3, 'Procrastinate', 'Menunda-nunda', 'verb', 'kata kerja', '/prəˈkræs.tɪ.neɪt/', 'Do not procrastinate when deadlines are near.', 'Jangan menunda-nunda ketika tenggat waktu dekat.'),
(19, 1, 3, 'Prioritize', 'Memprioritaskan', 'verb', 'kata kerja', '/praɪˈɒr.ə.taɪz/', 'Learn to prioritize important tasks first.', 'Belajarlah memprioritaskan tugas penting terlebih dahulu.'),
(20, 2, 1, 'Bread', 'Roti', 'noun', 'kata benda', '/bred/', 'Fresh bread smells wonderful.', 'Roti segar beraroma sangat harum.'),
(21, 2, 1, 'Delicious', 'Lezat', 'adjective', 'kata sifat', '/dɪˈlɪʃ.əs/', 'This homemade soup is delicious.', 'Sup buatan rumah ini lezat.'),
(22, 2, 1, 'Beverage', 'Minuman', 'noun', 'kata benda', '/ˈbev.ər.ɪdʒ/', 'Tea is a popular warm beverage.', 'Teh adalah minuman hangat yang populer.'),
(23, 2, 1, 'Sweet', 'Manis', 'adjective', 'kata sifat', '/swiːt/', 'This mango tastes very sweet.', 'Mangga ini rasanya sangat manis.'),
(24, 2, 1, 'Spoon', 'Sendok', 'noun', 'kata benda', '/spuːn/', 'Stir the coffee gently with a spoon.', 'Aduk kopi perlahan dengan sendok.'),
(25, 2, 2, 'Ingredient', 'Bahan masakan', 'noun', 'kata benda', '/ɪnˈɡriː.di.ənt/', 'Garlic is an essential ingredient here.', 'Bawang putih adalah bahan penting di sini.'),
(26, 2, 2, 'Savory', 'Gurih', 'adjective', 'kata sifat', '/ˈseɪ.vər.i/', 'I prefer savory snacks over sweet ones.', 'Saya lebih suka camilan gurih daripada manis.'),
(27, 2, 2, 'Recipe', 'Resep masakan', 'noun', 'kata benda', '/ˈres.ɪ.pi/', 'Grandma shared her secret cake recipe.', 'Nenek membagikan resep kue rahasianya.'),
(28, 2, 3, 'Appetizer', 'Hidangan pembuka', 'noun', 'kata benda', '/ˈæp.ə.taɪ.zər/', 'We ordered garlic bread as an appetizer.', 'Kami memesan roti bawang sebagai hidangan pembuka.'),
(29, 2, 3, 'Cuisine', 'Masakan khas', 'noun', 'kata benda', '/kwɪˈziːn/', 'Indonesian cuisine is rich in spices.', 'Masakan khas Indonesia kaya akan rempah.'),
(30, 3, 1, 'Notebook', 'Buku catatan', 'noun', 'kata benda', '/ˈnəʊt.bʊk/', 'Write the new words in your notebook.', 'Tulis kata-kata baru di buku catatanmu.'),
(31, 3, 1, 'Library', 'Perpustakaan', 'noun', 'kata benda', '/ˈlaɪ.brər.i/', 'We study quietly in the library.', 'Kami belajar dengan tenang di perpustakaan.'),
(32, 3, 1, 'Homework', 'Pekerjaan rumah', 'noun', 'kata benda', '/ˈhəʊm.wɜːk/', 'Did you finish your English homework?', 'Apakah kamu sudah menyelesaikan PR bahasa Inggrismu?'),
(33, 3, 1, 'Teacher', 'Guru', 'noun', 'kata benda', '/ˈtiː.tʃər/', 'Our English teacher is very patient.', 'Guru bahasa Inggris kami sangat sabar.'),
(34, 3, 2, 'Curriculum', 'Kurikulum', 'noun', 'kata benda', '/kəˈrɪk.jə.ləm/', 'Coding is now part of the school curriculum.', 'Koding kini bagian dari kurikulum sekolah.'),
(35, 3, 2, 'Assignment', 'Tugas kuliah/sekolah', 'noun', 'kata benda', '/əˈsaɪn.mənt/', 'Submit your assignment before Friday.', 'Kumpulkan tugasmu sebelum hari Jumat.'),
(36, 3, 3, 'Comprehension', 'Pemahaman', 'noun', 'kata benda', '/ˌkɒm.prɪˈhen.ʃən/', 'Reading aloud improves comprehension.', 'Membaca dengan suara keras meningkatkan pemahaman.'),
(37, 3, 3, 'Scholarship', 'Beasiswa', 'noun', 'kata benda', '/ˈskɒl.ə.ʃɪp/', 'She earned a full scholarship abroad.', 'Dia meraih beasiswa penuh ke luar negeri.'),
(38, 4, 1, 'Ticket', 'Tiket', 'noun', 'kata benda', '/ˈtɪk.ɪt/', 'Keep your train ticket in your pocket.', 'Simpan tiket keretamu di saku.'),
(39, 4, 1, 'Airport', 'Bandara', 'noun', 'kata benda', '/ˈeə.pɔːt/', 'We arrived at the airport two hours early.', 'Kami tiba di bandara dua jam lebih awal.'),
(40, 4, 1, 'Luggage', 'Bagasi / Koper', 'noun', 'kata benda', '/ˈlʌɡ.ɪdʒ/', 'Pack your luggage the night before.', 'Kemas kopermu malam sebelumnya.'),
(41, 4, 2, 'Itinerary', 'Rencana perjalanan', 'noun', 'kata benda', '/aɪˈtɪn.ər.ər.i/', 'Our travel itinerary includes three cities.', 'Rencana perjalanan kami mencakup tiga kota.'),
(42, 4, 2, 'Departure', 'Keberangkatan', 'noun', 'kata benda', '/dɪˈpɑː.tʃər/', 'Check the departure gate on the screen.', 'Periksa gerbang keberangkatan di layar.'),
(43, 4, 3, 'Destination', 'Tujuan wisata', 'noun', 'kata benda', '/ˌdes.tɪˈneɪ.ʃən/', 'Bali is a famous holiday destination.', 'Bali adalah destinasi liburan yang terkenal.'),
(44, 4, 3, 'Expedition', 'Ekspedisi', 'noun', 'kata benda', '/ˌek.spəˈdɪʃ.ən/', 'They joined a scientific expedition.', 'Mereka mengikuti ekspedisi ilmiah.');

INSERT INTO `quiz_questions` (`id`, `category_id`, `difficulty_level_id`, `vocabulary_id`, `word_label`, `question`, `example_context`, `explanation`) VALUES
(1, 1, 1, 1, 'Activity', 'Apa arti kata “activity” dalam bahasa Indonesia?', '“Swimming is my favorite activity.”', 'Activity berarti aktivitas. (Berenang adalah aktivitas favoritku.)'),
(2, 1, 1, 2, 'Breakfast', 'Apa arti kata “breakfast” dalam bahasa Indonesia?', '“I eat eggs for breakfast every day.”', 'Breakfast berarti sarapan. (Saya makan telur untuk sarapan setiap hari.)'),
(3, 1, 1, 3, 'Habit', 'Apa arti kata “habit” dalam bahasa Indonesia?', '“Reading is a good habit.”', 'Habit berarti kebiasaan. (Membaca adalah kebiasaan yang baik.)'),
(4, 1, 1, 4, 'Journey', 'Apa arti kata “journey” dalam bahasa Indonesia?', '“Life is a long and exciting journey.”', 'Journey berarti perjalanan. (Hidup adalah perjalanan yang panjang dan seru.)'),
(5, 1, 1, 5, 'Leisure', 'Apa arti kata “leisure” dalam bahasa Indonesia?', '“She paints during her leisure time.”', 'Leisure berarti waktu luang. (Dia melukis di waktu luangnya.)'),
(6, 1, 1, 6, 'Morning', 'Apa arti kata “morning” dalam bahasa Indonesia?', '“The morning air feels so fresh.”', 'Morning berarti pagi. (Udara pagi terasa sangat segar.)'),
(7, 1, 1, 7, 'Routine', 'Apa arti kata “routine” dalam bahasa Indonesia?', '“Exercise is part of my daily routine.”', 'Routine berarti rutinitas. (Olahraga adalah bagian dari rutinitasku.)'),
(8, 1, 1, 8, 'Schedule', 'Apa arti kata “schedule” dalam bahasa Indonesia?', '“Let me check my schedule first.”', 'Schedule berarti jadwal. (Biarkan saya memeriksa jadwal saya dulu.)'),
(9, 1, 1, 9, 'Task', 'Apa arti kata “task” dalam bahasa Indonesia?', '“She finished every task on time.”', 'Task berarti tugas. (Dia menyelesaikan setiap tugas tepat waktu.)'),
(10, 1, 1, 10, 'Weekend', 'Apa arti kata “weekend” dalam bahasa Indonesia?', '“We are going camping this weekend.”', 'Weekend berarti akhir pekan. (Kami akan pergi berkemah akhir pekan ini.)'),
(11, 1, 2, 11, 'Errand', 'Apa arti kata “errand” dalam bahasa Indonesia?', '“I need to run a quick errand at the bank.”', 'Errand berarti urusan singkat. (Saya perlu mengurus keperluan sebentar di bank.)'),
(12, 1, 2, 12, 'Chores', 'Apa arti kata “chores” dalam bahasa Indonesia?', '“Kids help with household chores on Sunday.”', 'Chores berarti pekerjaan rumah. (Anak-anak membantu pekerjaan rumah di hari Minggu.)'),
(13, 1, 2, 13, 'Tidy', 'Apa arti kata “tidy” dalam bahasa Indonesia?', '“Keep your study desk clean and tidy.”', 'Tidy berarti rapi. (Jaga meja belajarmu tetap bersih dan rapi.)'),
(14, 1, 2, 14, 'Commute', 'Apa arti kata “commute” dalam bahasa Indonesia?', '“Many workers commute by train every morning.”', 'Commute berarti perjalanan rutin. (Banyak pekerja bepergian dengan kereta setiap pagi.)'),
(15, 1, 2, 15, 'Grocery', 'Apa arti kata “grocery” dalam bahasa Indonesia?', '“We bought fresh vegetables at the grocery store.”', 'Grocery berarti belanjaan harian. (Kami membeli sayuran segar di toko kelontong.)'),
(16, 1, 3, 16, 'Resilient', 'Apa arti kata “resilient” dalam bahasa Indonesia?', '“She stayed resilient through every challenge.”', 'Resilient berarti tangguh. (Dia tetap tangguh menghadapi setiap tantangan.)'),
(17, 1, 3, 17, 'Consistent', 'Apa arti kata “consistent” dalam bahasa Indonesia?', '“Consistent practice leads to mastery.”', 'Consistent berarti konsisten. (Latihan yang konsisten membawa penguasaan.)'),
(18, 1, 3, 18, 'Procrastinate', 'Apa arti kata “procrastinate” dalam bahasa Indonesia?', '“Do not procrastinate when deadlines are near.”', 'Procrastinate berarti menunda-nunda. (Jangan menunda-nunda ketika tenggat waktu dekat.)'),
(19, 1, 3, 19, 'Prioritize', 'Apa arti kata “prioritize” dalam bahasa Indonesia?', '“Learn to prioritize important tasks first.”', 'Prioritize berarti memprioritaskan. (Belajarlah memprioritaskan tugas penting terlebih dahulu.)'),
(20, 2, 1, 20, 'Bread', 'Apa arti kata “bread” dalam bahasa Indonesia?', '“Fresh bread smells wonderful.”', 'Bread berarti roti. (Roti segar beraroma sangat harum.)'),
(21, 2, 1, 21, 'Delicious', 'Apa arti kata “delicious” dalam bahasa Indonesia?', '“This homemade soup is delicious.”', 'Delicious berarti lezat. (Sup buatan rumah ini lezat.)'),
(22, 2, 1, 22, 'Beverage', 'Apa arti kata “beverage” dalam bahasa Indonesia?', '“Tea is a popular warm beverage.”', 'Beverage berarti minuman. (Teh adalah minuman hangat yang populer.)'),
(23, 2, 1, 23, 'Sweet', 'Apa arti kata “sweet” dalam bahasa Indonesia?', '“This mango tastes very sweet.”', 'Sweet berarti manis. (Mangga ini rasanya sangat manis.)'),
(24, 2, 1, 24, 'Spoon', 'Apa arti kata “spoon” dalam bahasa Indonesia?', '“Stir the coffee gently with a spoon.”', 'Spoon berarti sendok. (Aduk kopi perlahan dengan sendok.)'),
(25, 2, 2, 25, 'Ingredient', 'Apa arti kata “ingredient” dalam bahasa Indonesia?', '“Garlic is an essential ingredient here.”', 'Ingredient berarti bahan masakan. (Bawang putih adalah bahan penting di sini.)'),
(26, 2, 2, 26, 'Savory', 'Apa arti kata “savory” dalam bahasa Indonesia?', '“I prefer savory snacks over sweet ones.”', 'Savory berarti gurih. (Saya lebih suka camilan gurih daripada manis.)'),
(27, 2, 2, 27, 'Recipe', 'Apa arti kata “recipe” dalam bahasa Indonesia?', '“Grandma shared her secret cake recipe.”', 'Recipe berarti resep masakan. (Nenek membagikan resep kue rahasianya.)'),
(28, 2, 3, 28, 'Appetizer', 'Apa arti kata “appetizer” dalam bahasa Indonesia?', '“We ordered garlic bread as an appetizer.”', 'Appetizer berarti hidangan pembuka. (Kami memesan roti bawang sebagai hidangan pembuka.)'),
(29, 2, 3, 29, 'Cuisine', 'Apa arti kata “cuisine” dalam bahasa Indonesia?', '“Indonesian cuisine is rich in spices.”', 'Cuisine berarti masakan khas. (Masakan khas Indonesia kaya akan rempah.)'),
(30, 3, 1, 30, 'Notebook', 'Apa arti kata “notebook” dalam bahasa Indonesia?', '“Write the new words in your notebook.”', 'Notebook berarti buku catatan. (Tulis kata-kata baru di buku catatanmu.)'),
(31, 3, 1, 31, 'Library', 'Apa arti kata “library” dalam bahasa Indonesia?', '“We study quietly in the library.”', 'Library berarti perpustakaan. (Kami belajar dengan tenang di perpustakaan.)'),
(32, 3, 1, 32, 'Homework', 'Apa arti kata “homework” dalam bahasa Indonesia?', '“Did you finish your English homework?”', 'Homework berarti pekerjaan rumah. (Apakah kamu sudah menyelesaikan PR bahasa Inggrismu?)'),
(33, 3, 1, 33, 'Teacher', 'Apa arti kata “teacher” dalam bahasa Indonesia?', '“Our English teacher is very patient.”', 'Teacher berarti guru. (Guru bahasa Inggris kami sangat sabar.)'),
(34, 3, 2, 34, 'Curriculum', 'Apa arti kata “curriculum” dalam bahasa Indonesia?', '“Coding is now part of the school curriculum.”', 'Curriculum berarti kurikulum. (Koding kini bagian dari kurikulum sekolah.)'),
(35, 3, 2, 35, 'Assignment', 'Apa arti kata “assignment” dalam bahasa Indonesia?', '“Submit your assignment before Friday.”', 'Assignment berarti tugas kuliah/sekolah. (Kumpulkan tugasmu sebelum hari Jumat.)'),
(36, 3, 3, 36, 'Comprehension', 'Apa arti kata “comprehension” dalam bahasa Indonesia?', '“Reading aloud improves comprehension.”', 'Comprehension berarti pemahaman. (Membaca dengan suara keras meningkatkan pemahaman.)'),
(37, 3, 3, 37, 'Scholarship', 'Apa arti kata “scholarship” dalam bahasa Indonesia?', '“She earned a full scholarship abroad.”', 'Scholarship berarti beasiswa. (Dia meraih beasiswa penuh ke luar negeri.)'),
(38, 4, 1, 38, 'Ticket', 'Apa arti kata “ticket” dalam bahasa Indonesia?', '“Keep your train ticket in your pocket.”', 'Ticket berarti tiket. (Simpan tiket keretamu di saku.)'),
(39, 4, 1, 39, 'Airport', 'Apa arti kata “airport” dalam bahasa Indonesia?', '“We arrived at the airport two hours early.”', 'Airport berarti bandara. (Kami tiba di bandara dua jam lebih awal.)'),
(40, 4, 1, 40, 'Luggage', 'Apa arti kata “luggage” dalam bahasa Indonesia?', '“Pack your luggage the night before.”', 'Luggage berarti bagasi / koper. (Kemas kopermu malam sebelumnya.)'),
(41, 4, 2, 41, 'Itinerary', 'Apa arti kata “itinerary” dalam bahasa Indonesia?', '“Our travel itinerary includes three cities.”', 'Itinerary berarti rencana perjalanan. (Rencana perjalanan kami mencakup tiga kota.)'),
(42, 4, 2, 42, 'Departure', 'Apa arti kata “departure” dalam bahasa Indonesia?', '“Check the departure gate on the screen.”', 'Departure berarti keberangkatan. (Periksa gerbang keberangkatan di layar.)'),
(43, 4, 3, 43, 'Destination', 'Apa arti kata “destination” dalam bahasa Indonesia?', '“Bali is a famous holiday destination.”', 'Destination berarti tujuan wisata. (Bali adalah destinasi liburan yang terkenal.)'),
(44, 4, 3, 44, 'Expedition', 'Apa arti kata “expedition” dalam bahasa Indonesia?', '“They joined a scientific expedition.”', 'Expedition berarti ekspedisi. (Mereka mengikuti ekspedisi ilmiah.)');

INSERT INTO `quiz_options` (`id`, `quiz_question_id`, `option_text`, `is_correct`) VALUES
(1, 1, 'Aktivitas', 1),
(2, 1, 'Tugas kuliah/sekolah', 0),
(3, 1, 'Beasiswa', 0),
(4, 1, 'Waktu luang', 0),
(5, 2, 'Ekspedisi', 0),
(6, 2, 'Sarapan', 1),
(7, 2, 'Pemahaman', 0),
(8, 2, 'Beasiswa', 0),
(9, 3, 'Kebiasaan', 1),
(10, 3, 'Perjalanan', 0),
(11, 3, 'Pekerjaan', 0),
(12, 3, 'Kesempatan', 0),
(13, 4, 'Rencana perjalanan', 0),
(14, 4, 'Perjalanan', 1),
(15, 4, 'Manis', 0),
(16, 4, 'Lezat', 0),
(17, 5, 'Kebiasaan', 0),
(18, 5, 'Sarapan', 0),
(19, 5, 'Waktu luang', 1),
(20, 5, 'Buku catatan', 0),
(21, 6, 'Memprioritaskan', 0),
(22, 6, 'Sarapan', 0),
(23, 6, 'Hidangan pembuka', 0),
(24, 6, 'Pagi', 1),
(25, 7, 'Rutinitas', 1),
(26, 7, 'Sendok', 0),
(27, 7, 'Keberangkatan', 0),
(28, 7, 'Pemahaman', 0),
(29, 8, 'Perjalanan rutin', 0),
(30, 8, 'Kurikulum', 0),
(31, 8, 'Pagi', 0),
(32, 8, 'Jadwal', 1),
(33, 9, 'Resep masakan', 0),
(34, 9, 'Pemahaman', 0),
(35, 9, 'Pagi', 0),
(36, 9, 'Tugas', 1),
(37, 10, 'Buku catatan', 0),
(38, 10, 'Perjalanan rutin', 0),
(39, 10, 'Akhir pekan', 1),
(40, 10, 'Kebiasaan', 0),
(41, 11, 'Belanjaan harian', 0),
(42, 11, 'Tugas kuliah/sekolah', 0),
(43, 11, 'Urusan singkat', 1),
(44, 11, 'Masakan khas', 0),
(45, 12, 'Pekerjaan rumah', 1),
(46, 12, 'Ekspedisi', 0),
(47, 12, 'Kebiasaan', 0),
(48, 12, 'Keberangkatan', 0),
(49, 13, 'Hidangan pembuka', 0),
(50, 13, 'Keberangkatan', 0),
(51, 13, 'Rapi', 1),
(52, 13, 'Kurikulum', 0),
(53, 14, 'Perjalanan rutin', 1),
(54, 14, 'Hidangan pembuka', 0),
(55, 14, 'Pekerjaan rumah', 0),
(56, 14, 'Buku catatan', 0),
(57, 15, 'Kebiasaan', 0),
(58, 15, 'Perpustakaan', 0),
(59, 15, 'Buku catatan', 0),
(60, 15, 'Belanjaan harian', 1),
(61, 16, 'Tugas', 0),
(62, 16, 'Pekerjaan rumah', 0),
(63, 16, 'Buku catatan', 0),
(64, 16, 'Tangguh', 1),
(65, 17, 'Konsisten', 1),
(66, 17, 'Guru', 0),
(67, 17, 'Beasiswa', 0),
(68, 17, 'Kurikulum', 0),
(69, 18, 'Sarapan', 0),
(70, 18, 'Kurikulum', 0),
(71, 18, 'Menunda-nunda', 1),
(72, 18, 'Masakan khas', 0),
(73, 19, 'Hidangan pembuka', 0),
(74, 19, 'Tugas', 0),
(75, 19, 'Memprioritaskan', 1),
(76, 19, 'Pagi', 0),
(77, 20, 'Pekerjaan rumah', 0),
(78, 20, 'Tugas', 0),
(79, 20, 'Beasiswa', 0),
(80, 20, 'Roti', 1),
(81, 21, 'Gurih', 0),
(82, 21, 'Resep masakan', 0),
(83, 21, 'Lezat', 1),
(84, 21, 'Minuman', 0),
(85, 22, 'Bandara', 0),
(86, 22, 'Pemahaman', 0),
(87, 22, 'Waktu luang', 0),
(88, 22, 'Minuman', 1),
(89, 23, 'Manis', 1),
(90, 23, 'Rutinitas', 0),
(91, 23, 'Gurih', 0),
(92, 23, 'Urusan singkat', 0),
(93, 24, 'Beasiswa', 0),
(94, 24, 'Waktu luang', 0),
(95, 24, 'Guru', 0),
(96, 24, 'Sendok', 1),
(97, 25, 'Bahan masakan', 1),
(98, 25, 'Gurih', 0),
(99, 25, 'Bandara', 0),
(100, 25, 'Sarapan', 0),
(101, 26, 'Gurih', 1),
(102, 26, 'Jadwal', 0),
(103, 26, 'Rapi', 0),
(104, 26, 'Tugas kuliah/sekolah', 0),
(105, 27, 'Pagi', 0),
(106, 27, 'Rutinitas', 0),
(107, 27, 'Resep masakan', 1),
(108, 27, 'Ekspedisi', 0),
(109, 28, 'Hidangan pembuka', 1),
(110, 28, 'Memprioritaskan', 0),
(111, 28, 'Manis', 0),
(112, 28, 'Menunda-nunda', 0),
(113, 29, 'Masakan khas', 1),
(114, 29, 'Manis', 0),
(115, 29, 'Sendok', 0),
(116, 29, 'Konsisten', 0),
(117, 30, 'Rencana perjalanan', 0),
(118, 30, 'Beasiswa', 0),
(119, 30, 'Buku catatan', 1),
(120, 30, 'Kebiasaan', 0),
(121, 31, 'Bahan masakan', 0),
(122, 31, 'Kebiasaan', 0),
(123, 31, 'Perpustakaan', 1),
(124, 31, 'Sarapan', 0),
(125, 32, 'Sarapan', 0),
(126, 32, 'Pekerjaan rumah', 1),
(127, 32, 'Tugas kuliah/sekolah', 0),
(128, 32, 'Tiket', 0),
(129, 33, 'Perjalanan', 0),
(130, 33, 'Minuman', 0),
(131, 33, 'Guru', 1),
(132, 33, 'Bagasi / Koper', 0),
(133, 34, 'Kurikulum', 1),
(134, 34, 'Akhir pekan', 0),
(135, 34, 'Minuman', 0),
(136, 34, 'Beasiswa', 0),
(137, 35, 'Tugas kuliah/sekolah', 1),
(138, 35, 'Tujuan wisata', 0),
(139, 35, 'Perjalanan', 0),
(140, 35, 'Resep masakan', 0),
(141, 36, 'Buku catatan', 0),
(142, 36, 'Pemahaman', 1),
(143, 36, 'Rutinitas', 0),
(144, 36, 'Pekerjaan rumah', 0),
(145, 37, 'Rapi', 0),
(146, 37, 'Beasiswa', 1),
(147, 37, 'Pemahaman', 0),
(148, 37, 'Memprioritaskan', 0),
(149, 38, 'Beasiswa', 0),
(150, 38, 'Manis', 0),
(151, 38, 'Pekerjaan rumah', 0),
(152, 38, 'Tiket', 1),
(153, 39, 'Sarapan', 0),
(154, 39, 'Manis', 0),
(155, 39, 'Akhir pekan', 0),
(156, 39, 'Bandara', 1),
(157, 40, 'Bagasi / Koper', 1),
(158, 40, 'Belanjaan harian', 0),
(159, 40, 'Pagi', 0),
(160, 40, 'Rutinitas', 0),
(161, 41, 'Rutinitas', 0),
(162, 41, 'Menunda-nunda', 0),
(163, 41, 'Rencana perjalanan', 1),
(164, 41, 'Tiket', 0),
(165, 42, 'Jadwal', 0),
(166, 42, 'Keberangkatan', 1),
(167, 42, 'Beasiswa', 0),
(168, 42, 'Gurih', 0),
(169, 43, 'Sendok', 0),
(170, 43, 'Tujuan wisata', 1),
(171, 43, 'Tugas kuliah/sekolah', 0),
(172, 43, 'Guru', 0),
(173, 44, 'Ekspedisi', 1),
(174, 44, 'Buku catatan', 0),
(175, 44, 'Sarapan', 0),
(176, 44, 'Sendok', 0);

INSERT INTO `cloze_questions` (`id`, `category_id`, `difficulty_level_id`, `vocabulary_id`, `sentence_with_blank`, `clue`, `correct_answer`, `explanation`) VALUES
(1, 1, 1, 1, 'Swimming is my favorite _____.', 'aktivitas (kata benda).', 'activity', 'Activity berarti aktivitas. Kalimat lengkap: Swimming is my favorite activity.'),
(2, 1, 1, 2, 'I eat eggs for _____ every day.', 'sarapan (kata benda).', 'breakfast', 'Breakfast berarti sarapan. Kalimat lengkap: I eat eggs for breakfast every day.'),
(3, 1, 1, 3, 'I read a book every night.\nReading is my daily _____.', 'sesuatu yang dilakukan berulang kali.', 'habit', 'Habit berarti kebiasaan. Kalimat lengkap: Reading is my daily habit.'),
(4, 1, 1, 4, 'Life is a long and exciting _____.', 'perjalanan (kata benda).', 'journey', 'Journey berarti perjalanan. Kalimat lengkap: Life is a long and exciting journey.'),
(5, 1, 1, 5, 'She paints during her _____ time.', 'waktu luang (kata benda).', 'leisure', 'Leisure berarti waktu luang. Kalimat lengkap: She paints during her leisure time.'),
(6, 1, 1, 6, 'The _____ air feels so fresh.', 'pagi (kata benda).', 'morning', 'Morning berarti pagi. Kalimat lengkap: The morning air feels so fresh.'),
(7, 1, 1, 7, 'Exercise is part of my daily _____.', 'rutinitas (kata benda).', 'routine', 'Routine berarti rutinitas. Kalimat lengkap: Exercise is part of my daily routine.'),
(8, 1, 1, 8, 'Let me check my _____ first.', 'jadwal (kata benda).', 'schedule', 'Schedule berarti jadwal. Kalimat lengkap: Let me check my schedule first.'),
(9, 1, 1, 9, 'She finished every _____ on time.', 'tugas (kata benda).', 'task', 'Task berarti tugas. Kalimat lengkap: She finished every task on time.'),
(10, 1, 1, 10, 'We are going camping this _____.', 'akhir pekan (kata benda).', 'weekend', 'Weekend berarti akhir pekan. Kalimat lengkap: We are going camping this weekend.'),
(11, 1, 2, 11, 'I need to run a quick _____ at the bank.', 'urusan singkat (kata benda).', 'errand', 'Errand berarti urusan singkat. Kalimat lengkap: I need to run a quick errand at the bank.'),
(12, 1, 2, 12, 'Kids help with household _____ on Sunday.', 'pekerjaan rumah (kata benda).', 'chores', 'Chores berarti pekerjaan rumah. Kalimat lengkap: Kids help with household chores on Sunday.'),
(13, 1, 2, 13, 'Keep your study desk clean and _____.', 'rapi (kata sifat).', 'tidy', 'Tidy berarti rapi. Kalimat lengkap: Keep your study desk clean and tidy.'),
(14, 1, 2, 14, 'Many workers _____ by train every morning.', 'perjalanan rutin (kata kerja).', 'commute', 'Commute berarti perjalanan rutin. Kalimat lengkap: Many workers commute by train every morning.'),
(15, 1, 2, 15, 'We bought fresh vegetables at the _____ store.', 'belanjaan harian (kata benda).', 'grocery', 'Grocery berarti belanjaan harian. Kalimat lengkap: We bought fresh vegetables at the grocery store.'),
(16, 1, 3, 16, 'She stayed _____ through every challenge.', 'tangguh (kata sifat).', 'resilient', 'Resilient berarti tangguh. Kalimat lengkap: She stayed resilient through every challenge.'),
(17, 1, 3, 17, '_____ practice leads to mastery.', 'konsisten (kata sifat).', 'consistent', 'Consistent berarti konsisten. Kalimat lengkap: Consistent practice leads to mastery.'),
(18, 1, 3, 18, 'Do not _____ when deadlines are near.', 'menunda-nunda (kata kerja).', 'procrastinate', 'Procrastinate berarti menunda-nunda. Kalimat lengkap: Do not procrastinate when deadlines are near.'),
(19, 1, 3, 19, 'Learn to _____ important tasks first.', 'memprioritaskan (kata kerja).', 'prioritize', 'Prioritize berarti memprioritaskan. Kalimat lengkap: Learn to prioritize important tasks first.'),
(20, 2, 1, 20, 'Fresh _____ smells wonderful.', 'roti (kata benda).', 'bread', 'Bread berarti roti. Kalimat lengkap: Fresh bread smells wonderful.'),
(21, 2, 1, 21, 'This homemade soup is _____.', 'lezat (kata sifat).', 'delicious', 'Delicious berarti lezat. Kalimat lengkap: This homemade soup is delicious.'),
(22, 2, 1, 22, 'Tea is a popular warm _____.', 'minuman (kata benda).', 'beverage', 'Beverage berarti minuman. Kalimat lengkap: Tea is a popular warm beverage.'),
(23, 2, 1, 23, 'This mango tastes very _____.', 'manis (kata sifat).', 'sweet', 'Sweet berarti manis. Kalimat lengkap: This mango tastes very sweet.'),
(24, 2, 1, 24, 'Stir the coffee gently with a _____.', 'sendok (kata benda).', 'spoon', 'Spoon berarti sendok. Kalimat lengkap: Stir the coffee gently with a spoon.'),
(25, 2, 2, 25, 'Garlic is an essential _____ here.', 'bahan masakan (kata benda).', 'ingredient', 'Ingredient berarti bahan masakan. Kalimat lengkap: Garlic is an essential ingredient here.'),
(26, 2, 2, 26, 'I prefer _____ snacks over sweet ones.', 'gurih (kata sifat).', 'savory', 'Savory berarti gurih. Kalimat lengkap: I prefer savory snacks over sweet ones.'),
(27, 2, 2, 27, 'Grandma shared her secret cake _____.', 'resep masakan (kata benda).', 'recipe', 'Recipe berarti resep masakan. Kalimat lengkap: Grandma shared her secret cake recipe.'),
(28, 2, 3, 28, 'We ordered garlic bread as an _____.', 'hidangan pembuka (kata benda).', 'appetizer', 'Appetizer berarti hidangan pembuka. Kalimat lengkap: We ordered garlic bread as an appetizer.'),
(29, 2, 3, 29, 'Indonesian _____ is rich in spices.', 'masakan khas (kata benda).', 'cuisine', 'Cuisine berarti masakan khas. Kalimat lengkap: Indonesian cuisine is rich in spices.'),
(30, 3, 1, 30, 'Write the new words in your _____.', 'buku catatan (kata benda).', 'notebook', 'Notebook berarti buku catatan. Kalimat lengkap: Write the new words in your notebook.'),
(31, 3, 1, 31, 'We study quietly in the _____.', 'perpustakaan (kata benda).', 'library', 'Library berarti perpustakaan. Kalimat lengkap: We study quietly in the library.'),
(32, 3, 1, 32, 'Did you finish your English _____?', 'pekerjaan rumah (kata benda).', 'homework', 'Homework berarti pekerjaan rumah. Kalimat lengkap: Did you finish your English homework?'),
(33, 3, 1, 33, 'Our English _____ is very patient.', 'guru (kata benda).', 'teacher', 'Teacher berarti guru. Kalimat lengkap: Our English teacher is very patient.'),
(34, 3, 2, 34, 'Coding is now part of the school _____.', 'kurikulum (kata benda).', 'curriculum', 'Curriculum berarti kurikulum. Kalimat lengkap: Coding is now part of the school curriculum.'),
(35, 3, 2, 35, 'Submit your _____ before Friday.', 'tugas kuliah/sekolah (kata benda).', 'assignment', 'Assignment berarti tugas kuliah/sekolah. Kalimat lengkap: Submit your assignment before Friday.'),
(36, 3, 3, 36, 'Reading aloud improves _____.', 'pemahaman (kata benda).', 'comprehension', 'Comprehension berarti pemahaman. Kalimat lengkap: Reading aloud improves comprehension.'),
(37, 3, 3, 37, 'She earned a full _____ abroad.', 'beasiswa (kata benda).', 'scholarship', 'Scholarship berarti beasiswa. Kalimat lengkap: She earned a full scholarship abroad.'),
(38, 4, 1, 38, 'Keep your train _____ in your pocket.', 'tiket (kata benda).', 'ticket', 'Ticket berarti tiket. Kalimat lengkap: Keep your train ticket in your pocket.'),
(39, 4, 1, 39, 'We arrived at the _____ two hours early.', 'bandara (kata benda).', 'airport', 'Airport berarti bandara. Kalimat lengkap: We arrived at the airport two hours early.'),
(40, 4, 1, 40, 'Pack your _____ the night before.', 'bagasi / koper (kata benda).', 'luggage', 'Luggage berarti bagasi / koper. Kalimat lengkap: Pack your luggage the night before.'),
(41, 4, 2, 41, 'Our travel _____ includes three cities.', 'rencana perjalanan (kata benda).', 'itinerary', 'Itinerary berarti rencana perjalanan. Kalimat lengkap: Our travel itinerary includes three cities.'),
(42, 4, 2, 42, 'Check the _____ gate on the screen.', 'keberangkatan (kata benda).', 'departure', 'Departure berarti keberangkatan. Kalimat lengkap: Check the departure gate on the screen.'),
(43, 4, 3, 43, 'Bali is a famous holiday _____.', 'tujuan wisata (kata benda).', 'destination', 'Destination berarti tujuan wisata. Kalimat lengkap: Bali is a famous holiday destination.'),
(44, 4, 3, 44, 'They joined a scientific _____.', 'ekspedisi (kata benda).', 'expedition', 'Expedition berarti ekspedisi. Kalimat lengkap: They joined a scientific expedition.');

INSERT INTO `quiz_results` (`user_id`, `category_id`, `difficulty_level_id`, `total_questions`, `correct_answers`, `wrong_answers`, `score`, `duration_seconds`) VALUES
(1, 1, 1, 10, 8, 2, 80, 272);

INSERT INTO `cloze_results` (`user_id`, `category_id`, `difficulty_level_id`, `total_questions`, `correct_answers`, `wrong_answers`, `score`, `duration_seconds`) VALUES
(1, 1, 1, 5, 5, 0, 100, 145);
