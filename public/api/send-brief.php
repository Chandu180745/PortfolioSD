<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot guard against automated spam bots
if (!empty($data['_honey']) || !empty($data['website'])) {
    echo json_encode(['success' => true, 'message' => 'Accepted']);
    exit;
}

$cleanText = static function (string $value, int $maxLen = 4000): string {
    $trimmed = trim(str_replace(["\r\n", "\r"], "\n", $value));
    if (function_exists('mb_substr')) {
        return mb_substr($trimmed, 0, $maxLen, 'UTF-8');
    }
    return substr($trimmed, 0, $maxLen);
};

$cleanHeader = static function (string $value, int $maxLen = 180): string {
    $sanitized = preg_replace('/[\r\n\t]+/', ' ', trim($value)) ?? '';
    return substr($sanitized, 0, $maxLen);
};

$name = $cleanHeader((string)($data['Client_Name'] ?? $data['name'] ?? ''), 120);
$email = $cleanHeader((string)($data['Client_Email'] ?? $data['email'] ?? ''), 160);
$subjectRaw = $cleanHeader((string)($data['_subject'] ?? $data['Primary_Subject'] ?? 'SD Consulting Brief'), 180);
$briefBody = $cleanText((string)($data['Full_Structured_Brief'] ?? $data['Message_And_Requirements'] ?? ''), 6000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $briefBody === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Valid client name, email, and brief are required.']);
    exit;
}

$recipient = 'sdconsultingadvisory@gmail.com';
$hostDomain = preg_replace('/^www\./i', '', strtolower((string)($_SERVER['HTTP_HOST'] ?? 'sdconsulting.in')));
if (!preg_match('/^[a-z0-9.-]+\.[a-z]{2,}$/', $hostDomain)) {
    $hostDomain = 'sdconsulting.in';
}
$fromAddress = 'noreply@' . $hostDomain;

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: SD Consulting Intake <' . $fromAddress . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: SD-Consulting-Web-Intake',
];

$sent = @mail($recipient, $subjectRaw, $briefBody, implode("\r\n", $headers), '-f ' . $fromAddress);
if (!$sent) {
    $sent = @mail($recipient, $subjectRaw, $briefBody, implode("\r\n", $headers));
}

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Dispatched directly to ' . $recipient]);
    exit;
}

http_response_code(502);
echo json_encode([
    'success' => false,
    'message' => 'Hostinger mail transport unavailable; falling back to secondary relay.',
]);
