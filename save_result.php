<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../includes/auth.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

$type            = ($data['type'] ?? 'quiz') === 'kata_rumpang' ? 'kata_rumpang' : 'quiz';
$categoryId      = (int) ($data['category_id'] ?? 1);
$categoryName    = (string) ($data['category_name'] ?? 'Kehidupan sehari-hari');
$levelId         = (int) ($data['level_id'] ?? 1);
$levelName       = (string) ($data['level_name'] ?? 'Mudah');
$totalQuestions  = max(1, (int) ($data['total_questions'] ?? 1));
$correctAnswers  = max(0, (int) ($data['correct_answers'] ?? 0));
$wrongAnswers    = max(0, $totalQuestions - $correctAnswers);
$score           = max(0, min(100, (int) ($data['score'] ?? 0)));
$durationSeconds = max(1, (int) ($data['duration_seconds'] ?? 0));
$wrongItems      = is_array($data['wrong_items'] ?? null) ? $data['wrong_items'] : [];

$savedToDb = false;

if (isLoggedIn()) {
    $pdo    = getDB();
    $userId = currentUser()['id'];

    if ($type === 'quiz') {
        $stmt = $pdo->prepare("
            INSERT INTO quiz_results
            (user_id, category_id, difficulty_level_id, total_questions, correct_answers, wrong_answers, score, duration_seconds)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$userId, $categoryId, $levelId, $totalQuestions, $correctAnswers, $wrongAnswers, $score, $durationSeconds]);
    } else {
        $stmt = $pdo->prepare("
            INSERT INTO cloze_results
            (user_id, category_id, difficulty_level_id, total_questions, correct_answers, wrong_answers, score, duration_seconds)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$userId, $categoryId, $levelId, $totalQuestions, $correctAnswers, $wrongAnswers, $score, $durationSeconds]);
    }
    $savedToDb = true;
}

$_SESSION['last_result'] = [
    'type'             => $type,
    'type_label'       => $type === 'quiz' ? 'Quiz' : 'Kata rumpang',
    'category_id'      => $categoryId,
    'category_name'    => $categoryName,
    'level_id'         => $levelId,
    'level_name'       => $levelName,
    'total_questions'  => $totalQuestions,
    'correct_answers'  => $correctAnswers,
    'wrong_answers'    => $wrongAnswers,
    'score'            => $score,
    'duration_seconds' => $durationSeconds,
    'wrong_items'      => $wrongItems,
    'saved_to_db'      => $savedToDb,
];

echo json_encode(['ok' => true, 'saved_to_db' => $savedToDb]);
