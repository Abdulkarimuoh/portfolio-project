<?php
$servername = "sql102.infinityfree.com"; 
$username = "if0_41883252";              
$password = "FdVqHZ9LbPlRAuC";             
$dbname = "if0_41883252_portfolio_db";   

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>