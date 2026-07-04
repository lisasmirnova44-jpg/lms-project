import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Employee() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🎓 Курсы для обучения</h1>

      {courses.map(c => (
        <div key={c.id} style={{ marginBottom: 15 }}>
          <Link to={`/course/${c.id}`}>
            <h3>📚 {c.title}</h3>
          </Link>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  );
}