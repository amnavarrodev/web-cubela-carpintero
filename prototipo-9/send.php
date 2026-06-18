<?php
/**
 * Simple contact form handler
 * Sends email and returns JSON response
 */

// Prevent direct access
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('HTTP/1.1 405 Method Not Allowed');
    exit('Method not allowed');
}

// Configuration
$to_email = "ivan.cubela@woodcraft.com"; // Replace with real email
$subject = "New Project Inquiry - Iván Cubela Carpentry";

// Sanitize and validate input
$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$phone = filter_input(INPUT_POST, 'phone', FILTER_SANITIZE_STRING);
$service = filter_input(INPUT_POST, 'service', FILTER_SANITIZE_STRING);
$message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING);

// Validate required fields
$errors = [];

if (empty($name)) {
    $errors[] = "Name is required.";
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "A valid email address is required.";
}

if (empty($message)) {
    $errors[] = "Project details are required.";
}

// If there are errors, return them
if (!empty($errors)) {
    header('HTTP/1.1 400 Bad Request');
    header('Content-Type: application/json');
    echo json_encode(['errors' => $errors]);
    exit;
}

// Build email content
$email_content = "New Project Inquiry\n\n";
$email_content .= "Name: $name\n";
$email_content .= "Email: $email\n";
$email_content .= "Phone: $phone\n";
$email_content .= "Service: $service\n\n";
$email_content .= "Project Details:\n$message\n\n";
$email_content .= "---\nSent from Iván Cubela Carpentry website";

// Headers
$headers = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
$mail_sent = mail($to_email, $subject, $email_content, $headers);

if ($mail_sent) {
    // Success - redirect will happen in JavaScript
    header('HTTP/1.1 200 OK');
    echo "OK";
} else {
    // Failed to send
    header('HTTP/1.1 500 Internal Server Error');
    echo "Failed to send email.";
}