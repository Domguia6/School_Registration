<?php
$host = "127.0.0.1";
$dbname = "school_db";
$username = "root";
$password = "Domguia6";
try {
 $pdo = new PDO(
 "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
 $username,
 $password
 );
 $pdo->setAttribute(
 PDO::ATTR_ERRMODE,
 PDO::ERRMODE_EXCEPTION
 );
} catch (PDOException $e) {
 http_response_code(500);
 header("Content-Type: application/json");
 echo json_encode([
 "success" => false,
 "message" => "Database connection failed"
 ]);
 exit;
}
?>