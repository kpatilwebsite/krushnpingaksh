<?php
// ============================================================
// contact.php — Enquiry form handler
// Place in: public_html/contact.php
// Accepts: POST, JSON body
// Returns: JSON { success: bool, message: string }
// ============================================================

// ── Security headers ─────────────────────────────────────────
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Allow requests from same origin only
// If you later add a subdomain, add it here
$allowed_origins = ['https://yourdomain.com', 'https://www.yourdomain.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}

// ── Only accept POST ─────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ── Load config ──────────────────────────────────────────────
require_once __DIR__ . '/config.php';

// ── Parse JSON body ──────────────────────────────────────────
$raw   = file_get_contents('php://input');
$data  = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request body.']);
    exit;
}

// ── Helper: sanitise plain text ──────────────────────────────
function clean(string $value): string {
    return trim(htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));
}

// ── Required fields ──────────────────────────────────────────
// Front-end uses field name "event" — accept both "event" and "event_type"
if (!isset($data['event_type']) && isset($data['event'])) {
    $data['event_type'] = $data['event'];
}

$required = ['name', 'phone', 'event_type', 'guests'];
foreach ($required as $field) {
    if (empty($data[$field])) {
        http_response_code(422);
        echo json_encode([
            'success' => false,
            'message' => "Field '{$field}' is required."
        ]);
        exit;
    }
}

// ── Lengths & format validation ──────────────────────────────
$name       = clean($data['name']);
$phone      = clean($data['phone']);
$event_type = clean($data['event_type']);
// guests may be a range string (e.g. "150-300") or a number
$guests_raw = clean($data['guests']);

if (mb_strlen($name) > 120) {
    exit_error('Name is too long.');
}
if (!preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
    exit_error('Enter a valid phone number.');
}
if (mb_strlen($guests_raw) > 20) {
    exit_error('Invalid guest count.');
}

// ── Optional fields ──────────────────────────────────────────
$email      = isset($data['email']) ? clean($data['email'])      : null;
$event_date = isset($data['event_date']) ? clean($data['event_date']) : null;
$theme      = isset($data['theme']) ? clean($data['theme'])      : null;
$message    = isset($data['message']) ? clean($data['message'])  : null;

// Validate email if provided
if ($email !== null && $email !== '') {
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        exit_error('Enter a valid email address.');
    }
    if (mb_strlen($email) > 180) {
        exit_error('Email address is too long.');
    }
} else {
    $email = null;
}

// Validate date if provided
if ($event_date !== null && $event_date !== '') {
    $d = DateTime::createFromFormat('Y-m-d', $event_date);
    if (!$d || $d->format('Y-m-d') !== $event_date) {
        exit_error('Invalid event date format.');
    }
} else {
    $event_date = null;
}

if ($theme   !== null && mb_strlen($theme)   > 120) $theme   = mb_substr($theme, 0, 120);
if ($message !== null && mb_strlen($message) > 2000) $message = mb_substr($message, 0, 2000);

// ── Connect to database ──────────────────────────────────────
try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    error_log('[KP-Contact] DB connection failed: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server error. Please try again later.']);
    exit;
}

// ── Insert into database ─────────────────────────────────────
try {
    $stmt = $pdo->prepare(
        'INSERT INTO inquiries
            (name, phone, email, event_type, guests, theme, message, event_date)
         VALUES
            (:name, :phone, :email, :event_type, :guests, :theme, :message, :event_date)'
    );
    $stmt->execute([
        ':name'       => $name,
        ':phone'      => $phone,
        ':email'      => $email,
        ':event_type' => $event_type,
        ':guests'     => $guests_raw,
        ':theme'      => $theme,
        ':message'    => $message,
        ':event_date' => $event_date,
    ]);
} catch (PDOException $e) {
    error_log('[KP-Contact] DB insert failed: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not save your enquiry. Please try again.']);
    exit;
}

// ── Send email notification to owner ────────────────────────
$email_display    = $email ?? 'Not provided';
$date_display     = $event_date ?? 'Not specified';
$theme_display    = $theme    ?? 'Not specified';
$message_display  = $message  ?? '—';

$subject = "New Enquiry from {$name} — Krushnpingaksh";

$body = "You have received a new event enquiry.\n\n"
    . "Name       : {$name}\n"
    . "Phone      : {$phone}\n"
    . "Email      : {$email_display}\n"
    . "Event Type : {$event_type}\n"
    . "Guests     : {$guests_raw}\n"
    . "Event Date : {$date_display}\n"
    . "Theme      : {$theme_display}\n\n"
    . "Message:\n{$message_display}\n\n"
    . "---\nLog in to your admin panel or database to view this enquiry.\n";

$headers  = "From: " . FROM_EMAIL . "\r\n";
$headers .= "Reply-To: " . ($email ?? FROM_EMAIL) . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// mail() may fail silently on some hosts; we log but don't fail the response
$mail_sent = @mail(OWNER_EMAIL, $subject, $body, $headers);
if (!$mail_sent) {
    error_log('[KP-Contact] mail() failed — enquiry was saved to DB.');
}

// ── Success ──────────────────────────────────────────────────
echo json_encode([
    'success' => true,
    'message' => 'Thank you! Your enquiry has been received. We will contact you soon.'
]);

// ── Utility ──────────────────────────────────────────────────
function exit_error(string $msg, int $code = 422): void {
    http_response_code($code);
    echo json_encode(['success' => false, 'message' => $msg]);
    exit;
}
