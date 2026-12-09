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
$formSubmitUrl = 'https://formsubmit.co/ajax/' . $recipient;

// Forward cleanly via cURL to FormSubmit so delivery uses verified HTTPS transport rather than unauthenticated local mail()
if (function_exists('curl_init')) {
    $forwardPayload = $data;
    unset($forwardPayload['_template']);
    $forwardPayload['_captcha'] = 'false';

    $ch = curl_init($formSubmitUrl);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 55,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: application/json',
            'Origin: https://sdconsulting.in',
            'Referer: https://sdconsulting.in/contact',
        ],
        CURLOPT_POSTFIELDS => json_encode($forwardPayload),
    ]);

    $respBody = curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 300 && is_string($respBody)) {
        $decoded = json_decode($respBody, true);
        if (is_array($decoded) && ($decoded['success'] === true || $decoded['success'] === 'true')) {
            echo json_encode(['success' => true, 'message' => 'Dispatched directly to ' . $recipient]);
            exit;
        }
        if (is_array($decoded) && !empty($decoded['message'])) {
            http_response_code(422);
            echo json_encode(['success' => false, 'message' => (string)$decoded['message']]);
            exit;
        }
    }
}

http_response_code(502);
echo json_encode([
    'success' => false,
    'message' => 'Server relay requires client FormSubmit relay.',
]);
