function StudentForm({
 form,
 setForm,
 onSubmit,
 editingId,
 cancelEdit
}) {
 function handleChange(event) {
 const { name, value } = event.target;
 setForm({
 ...form,
 [name]: value
 });
 }
 return (
 <section className="form-section">
 <h2>
 {editingId ? "Update Student" : "Register New Student"}
 </h2>
 <form onSubmit={onSubmit}>
 <div className="form-grid">
 <input
 name="student_code"
 placeholder="Student Registration Number"
 value={form.student_code}
 onChange={handleChange}
 required
 />
 <input
 name="first_name"
 placeholder="First Name"
 value={form.first_name}
 onChange={handleChange}
 required
 />
 <input
 name="last_name"
 placeholder="Last Name"
 value={form.last_name}
 onChange={handleChange}
 required
 />
 <select
 name="gender"
 value={form.gender}
 onChange={handleChange}
 required
 >
 <option value="">Select Gender</option>
 <option value="Male">Male</option>
 <option value="Female">Female</option>
 </select>
 <label className="field-label">
 Date of Birth
 <input
 type="date"
 name="date_of_birth"
 value={form.date_of_birth}
 onChange={handleChange}
 required
 />
 </label>
 <input
 name="class_name"
 placeholder="Class (e.g. Form 5)"
 value={form.class_name}
 onChange={handleChange}
 required
 />
 <input
 name="phone"
 placeholder="Telephone Number"
 value={form.phone}
 onChange={handleChange}
 />
 <input
 type="email"
 name="email"
 placeholder="Email Address"
 value={form.email}
 onChange={handleChange}
 />
 <input
 name="address"
 placeholder="Residential Address"
 value={form.address}
 onChange={handleChange}
 />
 </div>
 <button type="submit">
 {editingId ? "Update Student" : "Register Student"}
 </button>
 {editingId && (
 <button
 type="button"
 className="cancel"
 onClick={cancelEdit}
 >
 Cancel
 </button>
 )}
 </form>
 </section>
 );
}
export default StudentForm;