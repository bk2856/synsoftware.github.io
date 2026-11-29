<?php
/*
 * OPTIONAL inquiry handler for when the site moves to the outside server.
 * Works on almost any shared host with PHP. It:
 *   1. emails the message to $TO, and
 *   2. appends it to inquiries.csv (keep that file out of the public web folder).
 * To use it: set data-endpoint="contact/contact.php" on the <form> in index.html.
 * GitHub Pages cannot run PHP, so this file does nothing there.
 */
$TO       = 'bkuriakose@synsoftware.com';          // EDIT: who receives inquiries
$CSV_FILE = __DIR__ . '/../../inquiries.csv'; // EDIT: a path outside the public folder
$ALLOWED  = ['https://synsoftware.com', 'https://www.synsoftware.com']; // EDIT per site

header('Content-Type: application/json');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && !in_array($origin, $ALLOWED, true)) { http_response_code(403); exit('{"ok":false}'); }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')         { http_response_code(405); exit('{"ok":false}'); }
if (!empty($_POST['website']))                     { exit('{"ok":true}'); } // spam trap filled: pretend success

function field($k, $max = 2000) { return mb_substr(trim(str_replace(["\r", "\0"], '', $_POST[$k] ?? '')), 0, $max); }
$name  = field('name', 200);
$email = filter_var(field('email', 200), FILTER_VALIDATE_EMAIL);
$org   = field('organization', 200);
$topic = field('topic', 200);
$msg   = field('message', 5000);
$src   = field('_source', 100);
if (!$name || !$email || !$msg) { http_response_code(400); exit('{"ok":false}'); }

$fh = @fopen($CSV_FILE, 'a');
if ($fh) { fputcsv($fh, [date('c'), $src, $name, $email, $org, $topic, $msg]); fclose($fh); }

$subject = "Website inquiry ($src): " . preg_replace('/[\r\n]+/', ' ', $topic);
$body    = "Name: $name\nEmail: $email\nOrganization: $org\nTopic: $topic\n\n$msg\n";
$ok = @mail($TO, $subject, $body, "Reply-To: $email\r\nContent-Type: text/plain; charset=UTF-8");

if (!$ok && !$fh) { http_response_code(500); exit('{"ok":false}'); }
echo '{"ok":true}';
