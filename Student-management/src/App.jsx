import React, { useState } from "react";
import "./App.css";

function App() {
  const [studentId, setStudentId] = useState(""); 
  const [studentName, setStudentName] = useState("");
  const [department, setDepartment] = useState("");
  const [attendance, setAttendance] = useState("Present");

  const [students, setStudents] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const addStudent = () => {
    if (
      studentId.trim() === "" ||
      studentName.trim() === "" ||
      department.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: studentId,
      name: studentName,
      department,
      attendance,
    };

    setStudents([...students, newStudent]);

    setStudentId("");
    setStudentName("");
    setDepartment("");
    setAttendance("Present");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchSearch =
      student.id.toLowerCase().includes(searchText) ||
      student.name.toLowerCase().includes(searchText) ||
      student.department.toLowerCase().includes(searchText);

    const matchFilter =
      filter === "All" || student.attendance === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <select
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button onClick={addStudent}>
          Add Student
        </button>

      </div>

      <div className="searchSection">

        <input
          type="text"
          placeholder="Search by ID, Name or Department"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Present</option>
          <option>Absent</option>
        </select>

      </div>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Attendance</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5">No Students Found</td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>
                  <span
                    className={
                      student.attendance === "Present"
                        ? "present"
                        : "absent"
                    }
                  >
                    {student.attendance}
                  </span>
                </td>

                <td>
                  <button
                    className="deleteBtn"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;