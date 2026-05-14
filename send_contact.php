<?php
include "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $phone = mysqli_real_escape_string($conn, $_POST['phone']);

    $sql = "INSERT INTO contact (email, phone) VALUES ('$email', '$phone')";

    if (mysqli_query($conn, $sql)) {
        echo "<script>
                alert('info collected!');
                window.location.href='index.html';
              </script>";
    } else {
        echo "error: " . mysqli_error($conn);
    }
}
?>