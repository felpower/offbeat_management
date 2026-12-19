<?php
declare(strict_types=1);

header('Content-Type: text/plain; charset=UTF-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit('Bitte verwenden Sie das Kontaktformular.');
}

function formField(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) && !str_contains($value, "\0") ? trim($value) : '';
}

$name = formField('contactName');
$email = formField('contactEmail');
$subject = formField('contactSubject');
$message = formField('contactMessage');

if (!preg_match('/\A[^\r\n]{2,120}\z/u', $name)
    || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || preg_match('/[\r\n]/', $email)
    || !preg_match('/\A[^\r\n]{1,200}\z/u', $subject)
    || !preg_match('/\A.{10,5000}\z/us', $message)) {
    http_response_code(422);
    exit('Bitte prüfen Sie Name, E-Mail-Adresse, Betreff und Nachricht (10 bis 5.000 Zeichen).');
}

// Only the validated reply address goes into the headers. No database or file copy.
$mailbox = 'martin@offbeat-management.at';
$headers = [
    'From' => 'Offbeat Management <' . $mailbox . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'quoted-printable',
];
$body = "Name: $name\r\nE-Mail: $email\r\nBetreff: $subject\r\n\r\n$message";
if (!mail($mailbox, 'Kontaktformular Offbeat Management', quoted_printable_encode($body), $headers)) {
    http_response_code(503);
    exit('Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie mir direkt per E-Mail.');
}

echo 'OK';
