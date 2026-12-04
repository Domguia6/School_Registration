import { useState, useEffect } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";
const emptyForm = {
 student_code: "",
 first_name: "",
 last_name: "",
 gender: "",
 date_of_birth: "",
 class_name: "",
 phone: "",
 email: "",
 address: ""
};
function App() {
 const [students, setStudents] = useState([]);
 const [form, setForm] = useState(emptyForm);
 const [editingId, setEditingId] = useState(null);
 const [search, setSearch] = useState("");
 const [message, setMessage] = useState("");
 const [loading, setLoading] = useState(false);
 // Retrieve students from PHP API
 async function loadStudents() {
 try {
 const response = await fetch("/api/students.php");
 if (!response.ok) {
 throw new Error("Unable to load students");
 }
 const data = await response.json();
 setStudents(data);
 } catch (error) {
 setMessage(error.message);
 }
 }
 // Load students when the application starts
 useEffect(() => {
 loadStudents();
 }, []);
 // Register or update student
 async function handleSubmit(event) {
 event.preventDefault();
 setLoading(true);
 setMessage("");
 const isEditing = editingId !== null;
 const url = isEditing
 ? `/api/students.php?id=${editingId}`
 : "/api/students.php";
 try {
 const response = await fetch(url, {
 method: isEditing ? "PUT" : "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify(form)
 });
 const result = await response.json();
 if (!response.ok) {
 throw new Error(result.message || "Operation failed");
 }
 setMessage(result.message);
 setForm(emptyForm);
 setEditingId(null);
 await loadStudents();
 } catch (error) {
 setMessage(error.message);
 } finally {
 setLoading(false);
 }
 }
 // Prepare student information for editing
 function editStudent(student) {
 setForm({
 student_code: student.student_code,
 first_name: student.first_name,
 last_name: student.last_name,
 gender: student.gender,
 date_of_birth: student.date_of_birth,
 class_name: student.class_name,
 phone: student.phone || "",
 email: student.email || "",
 address: student.address || ""
 });
 setEditingId(student.id);
 window.scrollTo({
 top: 0,
 behavior: "smooth"
 });
 }
 // Delete student
 async function deleteStudent(id) {
 if (!window.confirm("Are you sure you want to delete this student?")) {
 return;
 }
 try {
 const response = await fetch(
 `/api/students.php?id=${id}`,
 {
 method: "DELETE"
 }
 );
 const result = await response.json();
 if (!response.ok) {
 throw new Error(result.message || "Delete failed");
 }
 setMessage(result.message);
 await loadStudents();
 } catch (error) {
 setMessage(error.message);
 }
 }
 // Cancel editing
 function cancelEdit() {
 setForm(emptyForm);
 setEditingId(null);
 }
 return (
 <div className="container">
 <Header />
 {message && (
 <div className="message">
 {message}
 </div>
 )}
 <StudentForm
 form={form}
 setForm={setForm}
 onSubmit={handleSubmit}
 editingId={editingId}
 cancelEdit={cancelEdit}
 />
 {loading && <p>Processing...</p>}
 <StudentList
 students={students}
 search={search}
 setSearch={setSearch}
 onEdit={editStudent}
 onDelete={deleteStudent}
 />
 </div>
 );
}
export default App;