<?php
header("Content-Type: application/json");
require_once "db.php";
// Read the HTTP request method
$method = $_SERVER["REQUEST_METHOD"];
// Retrieve student ID from URL
$id = isset($_GET["id"]) ? (int) $_GET["id"] : 0;
// GET: Display all students or one student
if ($method === "GET") {
 if ($id > 0) {
 $stmt = $pdo->prepare(
 "SELECT * FROM students WHERE id = ?"
 );
 $stmt->execute([$id]); 
 $student = $stmt->fetch(PDO::FETCH_ASSOC);
 echo json_encode($student ?: null);
 } else {
 $stmt = $pdo->query(
 "SELECT * FROM students ORDER BY id DESC"
 );
 echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
 }
}
// POST: Register a new student
elseif ($method === "POST") {
 $data = json_decode(file_get_contents("php://input"), true);
 $required = [
 "student_code",
 "first_name",
 "last_name",
 "gender",
 "date_of_birth",
 "class_name"
 ];
 foreach ($required as $field) {
 if (empty($data[$field])) {
 http_response_code(400);
 echo json_encode([
 "success" => false,
 "message" => "All required fields must be completed."
 ]);
 exit;
 }
 }
 try {
 $sql = "INSERT INTO students
 (student_code, first_name, last_name, gender,
 date_of_birth, class_name, phone, email, address)
 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
 $stmt = $pdo->prepare($sql);
 $stmt->execute([
 trim($data["student_code"]),
 trim($data["first_name"]),
 trim($data["last_name"]),
 $data["gender"],
 $data["date_of_birth"],
 trim($data["class_name"]),
 $data["phone"] ?? null,
 $data["email"] ?? null,
 $data["address"] ?? null
 ]);
 http_response_code(201);
 echo json_encode([
 "success" => true,
 "message" => "Student registered successfully."
 ]);
 } catch (PDOException $e) {
 if ($e->getCode() === "23000") {
 http_response_code(409);
 echo json_encode([
 "success" => false,
 "message" => "Student code already exists."
 ]);
 } else {
 http_response_code(500);
 echo json_encode([
 "success" => false,
 "message" => "Unable to register student."
 ]);
 }
 }
}
// PUT: Update student information
elseif ($method === "PUT") {
 $data = json_decode(file_get_contents("php://input"), true);
 if ($id <= 0) {
 http_response_code(400);
 echo json_encode([
 "success" => false,
 "message" => "Invalid student ID."
 ]);
 exit;
 }
 $sql = "UPDATE students SET
 student_code = ?,
 first_name = ?,
 last_name = ?,
 gender = ?,
 date_of_birth = ?,
 class_name = ?,
 phone = ?,
 email = ?,
 address = ?
 WHERE id = ?";
 try {
 $stmt = $pdo->prepare($sql);
 $stmt->execute([
 trim($data["student_code"]),
 trim($data["first_name"]),
 trim($data["last_name"]),
 $data["gender"],
 $data["date_of_birth"],
 trim($data["class_name"]),
 $data["phone"] ?? null,
 $data["email"] ?? null,
 $data["address"] ?? null,
 $id
 ]);
 echo json_encode([
 "success" => true,
 "message" => "Student updated successfully."
 ]);
 } catch (PDOException $e) {
 http_response_code(
 $e->getCode() === "23000" ? 409 : 500
 );
 echo json_encode([
 "success" => false,
 "message" => "Unable to update student."
 ]);
 }
}
// DELETE: Remove a student
elseif ($method === "DELETE") {
 if ($id <= 0) {
 http_response_code(400);
 echo json_encode([
 "success" => false,
 "message" => "Invalid student ID."
 ]);
 exit;
 }
 $stmt = $pdo->prepare(
 "DELETE FROM students WHERE id = ?"
 );
 $stmt->execute([$id]);
 echo json_encode([
 "success" => true,
 "message" => "Student deleted successfully."
 ]);
}
// Unsupported request
else {
 http_response_code(405);
 echo json_encode([
 "success" => false,
 "message" => "Method not allowed."
 ]);
}
?>