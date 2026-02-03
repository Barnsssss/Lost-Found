<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/config.php'; // your DB connection

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success'=>false, 'message'=>'Invalid request method']);
    exit;
}

$username = trim($_POST['username'] ?? '');
$password = trim($_POST['password'] ?? '');
$role     = trim($_POST['role'] ?? '');

if ($username === '' || $password === '' || $role === '') {
    echo json_encode(['success'=>false,'message'=>'All fields are required']);
    exit;
}

// Fetch user from DB
$sql = "SELECT id, username, password, role FROM users WHERE username=? AND role=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ss', $username, $role);
$stmt->execute();
$result = $stmt->get_result();

if($result->num_rows === 0){
    echo json_encode(['success'=>false,'message'=>'User not found']);
    exit;
}

$user = $result->fetch_assoc();

// Check password (replace with password_verify if hashed)
if($password !== $user['password']){
    echo json_encode(['success'=>false,'message'=>'Incorrect password']);
    exit;
}

// Store session
$_SESSION['user_id']  = $user['id'];
$_SESSION['username'] = $user['username'];
$_SESSION['role']     = $user['role'];

// Redirect path
$redirect = ($role === 'admin') ? 'admin/admin.php' : 'user/student.php';

echo json_encode(['success'=>true,'message'=>'Login successful','redirect'=>$redirect]);
