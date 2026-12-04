function StudentList({
 students,
 search,
 setSearch,
 onEdit,
 onDelete
}) {
 const filteredStudents = students.filter(student => {
 const value = search.toLowerCase();
 return (
 student.first_name.toLowerCase().includes(value) ||
 student.last_name.toLowerCase().includes(value) ||
 student.student_code.toLowerCase().includes(value)
 );
 });
 return (
 <section className="list-section">
 <h2>Registered Students</h2>
 <input
 className="search"
 placeholder="Search by name or registration number"
 value={search}
 onChange={e => setSearch(e.target.value)}
 />
 <div className="table-container">
 <table>
 <thead>
 <tr>
 <th>Registration No.</th>
 <th>First Name</th>
 <th>Last Name</th>
 <th>Gender</th>
 <th>Class</th>
 <th>Telephone</th>
 <th>Actions</th>
 </tr>
 </thead>
 <tbody>
 {filteredStudents.map(student => (
 <tr key={student.id}>
 <td>{student.student_code}</td>
 <td>{student.first_name}</td>
 <td>{student.last_name}</td>
 <td>{student.gender}</td>
 <td>{student.class_name}</td>
 <td>{student.phone}</td>
 <td>
 <button
 className="edit"
 onClick={() => onEdit(student)}
 >
 Edit
 </button>
 <button
 className="delete"
 onClick={() => onDelete(student.id)}
 >
 Delete
 </button>
 </td>
 </tr>
 ))}
 {filteredStudents.length === 0 && (
 <tr>
 <td colSpan="7">
 No students found.
 </td>
 </tr>
 )}
 </tbody>
 </table>
 </div>
 <p>
 Total students: {students.length}
 </p>
 </section>
 );
}
export default StudentList;