<?php
$host = 'localhost';
$dbname = 'db_loginsystem';
$username = 'root'; // Ganti dengan username DB Anda
$password = ''; // Ganti dengan password DB Anda

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>