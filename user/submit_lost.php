<?php
include 'dp.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    // Get POST data and sanitize
    $name = trim($_POST['lostName']);
    $strand = trim($_POST['lostStrand']);
    $contact = trim($_POST['lostContact']);
    $status = $_POST['lostStatus'];       // 'lost' or 'found'
    $item = trim($_POST['lostItem']);
    $building = $_POST['building'];       // 'main', 'annex1', 'annex2'
    $description = trim($_POST['lostDescription']);
    $last_seen = trim($_POST['lostLastSeen']);

    // Prepare SQL statement
    $stmt = $conn->prepare("INSERT INTO lost_and_found_reports 
        (name, strand, contact, status, item, building, description, last_seen) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

    $stmt->bind_param("ssssssss", $name, $strand, $contact, $status, $item, $building, $description, $last_seen);

    if ($stmt->execute()) {
        echo "Report submitted successfully!";
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
    $conn->close();
}
?>
