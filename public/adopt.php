<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Parse JSON or form-encoded payload
$raw = file_get_contents('php://input');
$data = [];
if (is_string($raw) && trim($raw) !== '' && str_starts_with(trim($raw), '{')) {
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
} else {
    $data = $_POST;
}

// Honeypot anti-spam check
$honeypot = trim((string)($data['website_url'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

function clean_line(mixed $val, int $maxLen = 200): string {
    $str = trim((string)($val ?? ''));
    $str = str_replace(["\r", "\n", "\0"], ' ', $str);
    return mb_substr($str, 0, $maxLen);
}

function clean_text(mixed $val, int $maxLen = 2000): string {
    $str = trim((string)($val ?? ''));
    $str = str_replace("\0", '', $str);
    return mb_substr($str, 0, $maxLen);
}

$lang          = clean_line($data['lang'] ?? 'en', 10);
$kitten        = clean_line($data['kitten'] ?? 'Nora', 60);
$name          = clean_line($data['name'] ?? '', 120);
$email         = clean_line($data['email'] ?? '', 160);
$contact       = clean_line($data['contact'] ?? '', 160);
$location      = clean_line($data['location'] ?? '', 80);

$householdRaw  = $data['household'] ?? [];
if (is_array($householdRaw)) {
    $household = implode(', ', array_map(fn($v) => clean_line($v, 60), $householdRaw));
} else {
    $household = clean_line($householdRaw, 200);
}
$kidsAge       = clean_line($data['kids_age'] ?? '', 120);

$housing       = clean_line($data['housing'] ?? '', 80);
$landlordOk    = clean_line($data['landlord_ok'] ?? '', 80);
$indoorOutdoor = clean_line($data['indoor_outdoor'] ?? '', 100);
$windowNets    = clean_line($data['window_nets'] ?? '', 100);
$otherPets     = clean_line($data['other_pets'] ?? '', 40);
$otherPetsInfo = clean_text($data['other_pets_info'] ?? '', 1000);
$hoursAlone    = clean_line($data['hours_alone'] ?? '', 60);

$whyNora       = clean_text($data['why_nora'] ?? '', 2000);
$agreeVet      = !empty($data['agree_vet']);
$agreeChat     = !empty($data['agree_chat']);
$agreeReturn   = !empty($data['agree_return']);

// Required field validation
if (
    $name === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $contact === '' ||
    $location === '' ||
    $household === '' ||
    $housing === '' ||
    $indoorOutdoor === '' ||
    $windowNets === '' ||
    $otherPets === '' ||
    $hoursAlone === '' ||
    $whyNora === '' ||
    !$agreeVet ||
    !$agreeChat ||
    !$agreeReturn
) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Missing or invalid required fields']);
    exit;
}

$to = 'tinypawshaven7@gmail.com';
$subject = sprintf('[Tiny Paws Haven] New adoption application for %s from %s', $kitten, $name);

$lines = [
    'NEW ADOPTION APPLICATION',
    '========================',
    'Kitten: ' . $kitten,
    'Language: ' . strtoupper($lang),
    'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '',
    '1. ABOUT THE APPLICANT',
    '----------------------',
    'Name: ' . $name,
    'Email: ' . $email,
    'WhatsApp / Instagram: ' . $contact,
    'Location: ' . $location,
    'Household: ' . $household,
];

if ($kidsAge !== '') {
    $lines[] = 'Kids ages: ' . $kidsAge;
}

$lines[] = '';
$lines[] = '2. HOME & SAFETY';
$lines[] = '----------------';
$lines[] = 'Housing: ' . $housing;
if ($landlordOk !== '') {
    $lines[] = 'Landlord agreement: ' . $landlordOk;
}
$lines[] = 'Indoor / Outdoor: ' . $indoorOutdoor;
$lines[] = 'Window / Balcony nets: ' . $windowNets;
$lines[] = 'Other pets: ' . $otherPets;
if ($otherPetsInfo !== '') {
    $lines[] = 'Other pets details: ' . $otherPetsInfo;
}
$lines[] = 'Hours alone per day: ' . $hoursAlone;

$lines[] = '';
$lines[] = '3. COMMITMENT & MESSAGE';
$lines[] = '-----------------------';
$lines[] = 'What caught their eye about ' . $kitten . ':';
$lines[] = $whyNora;
$lines[] = '';
$lines[] = 'Confirmed agreements:';
$lines[] = '[x] Remaining vaccine boosters & future spaying covered by adopter';
$lines[] = '[x] Happy to have a short chat or video call with Lua & Davide';
$lines[] = '[x] Promises to contact Tiny Paws Haven first if ever unable to keep ' . $kitten;

$body = implode("\r\n", $lines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Tiny Paws Haven <noreply@tinypawshaven7.com>',
    'Reply-To: ' . $email,
    'X-Mailer: TinyPawsHaven/1.0',
];

$sent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail delivery failed']);
    exit;
}

echo json_encode(['ok' => true]);
