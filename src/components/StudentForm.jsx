import React, { useState } from "react";

const StudentForm = ({ addStudent }) => {
  const [form, setForm] = useState({ name: "", age: "", className: "", email: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Name required");
    // simple validation
    const student = {
      name: form.name.trim(),
      age: form.age ? Number(form.age) : null,
      className: form.className.trim(),
      email: form.email.trim()
    };
    addStudent(student);
    setForm({ name: "", age: "", className: "", email: "" });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
        <input name="age" value={form.age} onChange={handleChange} placeholder="Age" type="number" min="1" />
        <input name="className" value={form.className} onChange={handleChange} placeholder="Class (eg. 12A)" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email (optional)" type="email" />
      </div>
      <button className="primary-btn" type="submit">Add Student</button>
    </form>
  );
};

export default StudentForm;
