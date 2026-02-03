<?php
session_start();

// Prevent caching so Back button cannot show page after logout
header("Cache-Control: no-cache, no-store, must-revalidate"); // HTTP 1.1
header("Pragma: no-cache"); // HTTP 1.0
header("Expires: 0"); // Proxies

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: ../login.html');
    exit();
}
?>

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Lost & Found</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- TOP BAR -->
  <header class="topbar">
    <button class="menu" aria-label="menu" id="menuButton">
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>
  </header>

  <!-- SIDE MENU -->
  <nav class="side-menu" id="sideMenu">
    <button class="close-btn" id="closeMenu">&larr;</button>
    <div class="side-item">List of Lost</div>
    <div class="side-item">List of Found</div>
    <div class="side-item">Customer Service</div>
    <!-- Logout link pointing to logout.php -->
    <a class="side-item" href="logout.php">Log Out</a>
  </nav>

  <!-- CENTER CONTENT -->
  <form class="center-area" id="lostFormAjax">
    <div class="buttons">
        <button class="pill" id="lostBtn" type="button">Report</button>
    </div>

    <!-- FORM -->
    <div id="lostForm" class="form-section">
        <h2>Report Lost / Found</h2>
        <input type="text" id="lostName" name="lostName" placeholder="Name" required>
        <input type="text" id="lostStrand" name="lostStrand" placeholder="Strand" required>
        <input type="text" id="lostContact" name="lostContact" placeholder="Contact Number / Email" required>
        <small id="error" style="color:red" display="none"></small>

        <div class="radio-group">
            <label><input type="radio" name="lostStatus" value="lost" required> Lost</label>
            <label><input type="radio" name="lostStatus" value="found"> Found</label>
        </div>

        <input type="text" id="lostItem" name="lostItem" placeholder="Item" required>

        <div class="build-group">
            <label><input type="radio" name="building" value="main" required> Main</label>
            <label><input type="radio" name="building" value="annex1"> Annex 1</label>
            <label><input type="radio" name="building" value="annex2"> Annex 2</label>
        </div>

        <textarea id="lostDescription" name="lostDescription" placeholder="Description"></textarea>
        <input type="text" id="lostLastSeen" name="lostLastSeen" placeholder="Last Seen">

        <button class="submit-btn" type="submit">Submit</button>
        <div id="formMessage" style="margin-top:10px;color:green;"></div>
    </div>

    

   
    <button class="fbt" id="foundBtn" type="button">Found</button>

    <div id="lostItemsContainer"></div>
    <div id="foundItemsContainer"></div>
</form>

  <script src="student.js"></script>
</body>
</html>
