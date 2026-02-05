import React, { useState, useMemo } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

const SAMPLE = [
  { id: 1, name: "Aarthi", age: 18, className: "12A", email: "aarthi@example.com" },
  { id: 2, name: "Bala", age: 17, className: "11B", email: "bala@example.com" },
  { id: 3, name: "Chitra", age: 19, className: "12C", email: "chitra@example.com" }
];

const App = () => {
  const [students, setStudents] = useState(SAMPLE);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("name"); // name | age

  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now() };
    setStudents([newStudent, ...students]);
  };

  const updateStudent = (id, newData) => {
    setStudents(students.map(s => (s.id === id ? { ...s, ...newData } : s)));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = students.filter(s =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      (s.email && s.email.toLowerCase().includes(q)) ||
      (s.className && s.className.toLowerCase().includes(q))
    );

    list.sort((a, b) => {
      if (sortBy === "age") return a.age - b.age;
      // default: name
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [students, query, sortBy]);

  return (
    <div className="App">
      <header>
        <h1>Student List Manager</h1>
        <div className="controls">
          <input
            type="search"
            placeholder="Search by name, class or email..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
            <option value="name">Sort: Name</option>
            <option value="age">Sort: Age</option>
          </select>
        </div>
      </header>

      <main>
        <StudentForm addStudent={addStudent} />

        <StudentList
          students={filtered}
          updateStudent={updateStudent}
          deleteStudent={deleteStudent}
        />
      </main>
    </div>
  );
};

export default App;
