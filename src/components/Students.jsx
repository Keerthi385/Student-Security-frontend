import { useEffect, useState } from "react";
import api from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [student, setStudent] = useState({
    name: "",
    course: "",
    fees: ""
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await api.get("/students");
    setStudents(res.data);
  };

  const saveStudent = async () => {
    if (editId) {
      await api.put(`/students/${editId}`, student);
      setEditId(null);
    } else {
      await api.post("/students", student);
    }
    setStudent({ name: "", course: "", fees: "" });
    loadStudents();
  };

  const editStudent = (s) => {
    setStudent(s);
    setEditId(s.id);
  };

  const deleteStudent = async (id) => {
    await api.delete(`/students/${id}`);
    loadStudents();
  };

  return (
    <div className="card">
      <h2>Student Management</h2>

      <input
        placeholder="Name"
        value={student.name}
        onChange={e => setStudent({ ...student, name: e.target.value })}
      />

      <input
        placeholder="Course"
        value={student.course}
        onChange={e => setStudent({ ...student, course: e.target.value })}
      />

      <input
        placeholder="Fees"
        value={student.fees}
        onChange={e => setStudent({ ...student, fees: e.target.value })}
      />

      <button onClick={saveStudent}>
        {editId ? "Update" : "Add"}
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Fees</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.fees}</td>
              <td>
                <button onClick={() => editStudent(s)}>Edit</button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
