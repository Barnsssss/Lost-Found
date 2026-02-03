<?php
$host = "localhost";
$user = "root";       // change if needed
$pass = "";           // change if needed
$db   = "lost_found";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Database connection failed");
}
?>
