<?php
session_start();

// Clear all session variables
session_unset();

// Destroy the session
session_destroy();

// Optional: prevent caching just in case
header("Cache-Control: no-cache, no-store, must-revalidate"); // HTTP 1.1
header("Pragma: no-cache"); // HTTP 1.0
header("Expires: 0"); // Proxies

// Redirect to login page
header('Location: ../login.html');
exit();
