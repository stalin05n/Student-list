import React from "react";
import StudentCard from "./StudentCard";

const StudentList = ({ students, updateStudent, deleteStudent }) => {
  if (!students || students.length === 0) {
    return <p className="empty">No students found.</p>;
  }

  return (
    <div className="card-grid">
      {students.map(s => (
        <StudentCard
          key={s.id}
          student={s}
          updateStudent={updateStudent}
          deleteStudent={deleteStudent}
        />
      ))}
    </div>
  );
};

export default StudentList;
