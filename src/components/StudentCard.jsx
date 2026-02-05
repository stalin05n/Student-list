import React, { useState } from "react";

const StudentCard = ({ student, updateStudent, deleteStudent }) => {
  const [editing, setEditing] = useState(false);
  const [edit, setEdit] = useState({
    name: student.name,
    age: student.age || "",
    className: student.className || "",
    email: student.email || ""
  });

  const startEdit = () => {
    setEdit({ name: student.name, age: student.age || "", className: student.className || "", email: student.email || "" });
    setEditing(true);
  };

  const save = () => {
    if (!edit.name.trim()) return alert("Name required");
    updateStudent(student.id, { name: edit.name.trim(), age: edit.age ? Number(edit.age) : null, className: edit.className.trim(), email: edit.email.trim() });
    setEditing(false);
  };

  return (
    <div className="student-card">
      <div className="card-top">
        <div className="avatar">
          {student.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase()}
        </div>

        <div className="card-actions">
          {editing ? (
            <>
              <button className="save-btn" onClick={save}>Save</button>
              <button className="cancel-btn" onClick={() => setEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button className="edit-btn" onClick={startEdit} title="Edit">✏️</button>
              <button className="delete-btn" onClick={() => deleteStudent(student.id)} title="Delete">🗑</button>
            </>
          )}
        </div>
      </div>

      <div className="card-body">
        {editing ? (
          <>
            <input className="edit-field" value={edit.name} onChange={e => setEdit({ ...edit, name: e.target.value })} />
            <div className="row">
              <input className="edit-field small" value={edit.age} onChange={e => setEdit({ ...edit, age: e.target.value })} type="number" min="1" />
              <input className="edit-field small" value={edit.className} onChange={e => setEdit({ ...edit, className: e.target.value })} />
            </div>
            <input className="edit-field" value={edit.email} onChange={e => setEdit({ ...edit, email: e.target.value })} />
          </>
        ) : (
          <>
            <h3 className="student-name">{student.name}</h3>
            <p className="meta">Age: <strong>{student.age ?? "—"}</strong></p>
            <p className="meta">Class: <strong>{student.className || "—"}</strong></p>
            <p className="meta">Email: <strong>{student.email || "—"}</strong></p>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentCard;
