<?php
header("Content-Type: text");
include "db.php";

$result = mysqli_query($conn, "SELECT project_name, description, image_url FROM projects");

echo '<?xml version="1.0" encoding="UTF-8"?>';
echo '<projects>';
while($row = mysqli_fetch_assoc($result)) {
    echo '<project>';
    echo '<name>' . htmlspecialchars($row["project_name"]) . '</name>';
    echo '<desc>' . htmlspecialchars($row["description"]) . '</desc>';
    echo '<image>' . htmlspecialchars($row["image_url"]) . '</image>'; 
    echo '</project>';
}
echo '</projects>';
?>