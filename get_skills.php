<?php
header("Content-Type: text");
include "db.php";

$result = mysqli_query($conn, "SELECT skill_name FROM skills");

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<skills>";
while($row = mysqli_fetch_assoc($result)) {
    echo "<skill>" . htmlspecialchars($row["skill_name"]) . "</skill>";
}
echo "</skills>";
?>