<?php
header("Content-Type: text");
include "db.php";

$result = mysqli_query($conn, "SELECT name, title, bio FROM about_me LIMIT 1");
$row = mysqli_fetch_assoc($result);

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<user>";
echo "<name>" . $row["name"] . "</name>";
echo "<title>" . $row["title"] . "</title>";
echo "<bio>" . $row["bio"] . "</bio>";
echo "</user>";
?>