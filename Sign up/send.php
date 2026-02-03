<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $form_type = $_POST['form_type'] ?? '';
    if ($form_type !== 'register') {
        echo json_encode(['success' => false, 'message' => 'Invalid form type']);
        exit;
    }

    $fullname  = trim($_POST['fullname'] ?? '');
    $username  = trim($_POST['username'] ?? '');
    $mobile    = trim($_POST['mobile'] ?? '');
    $password  = trim($_POST['password'] ?? '');
    $role      = $_POST['role'] ?? '';
    $studentNo = trim($_POST['studentNo'] ?? '');
    $strand    = trim($_POST['strand'] ?? '');

    if (!$fullname || !$username || !$mobile || !$password) {
        echo json_encode(['success' => false, 'message' => 'Missing required fields']);
        exit;
    }

    $mail = new PHPMailer(true);

    try {

        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'anonymous99560@gmail.com';
        $mail->Password   = 'pnwr szjb vxgd tyyn';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        $mail->setFrom('anonymous99560@gmail.com', 'Website Registration');
        $mail->addAddress('admin@example.com', 'Admin');

        $mail->isHTML(false);
        $mail->Subject = "New Registration: $fullname";
        $mail->Body    = "
Full Name: $fullname
Username: $username
Mobile: $mobile
Role: $role
Student No: $studentNo
Strand: $strand
Password: $password
        ";

        $mail->send();
        echo json_encode([
            'success' => true, 
            'message' => 'Your registration has been received. Please wait 24 hours for approval.'
        ]);
    } catch (Exception $e) {
        echo json_encode([
            'success' => false, 
            'message' => "Email could not be sent. Mailer Error: {$mail->ErrorInfo}"
        ]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
