import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState(null);

  const loadCourses = async () => {
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const createCourse = async () => {
    await api.post("/courses", {
      title,
      description,
    });

    setTitle("");
    setDescription("");
    loadCourses();
  };

  const deleteCourse = async (id) => {
    await api.delete(`/courses/${id}`);
    loadCourses();
  };

  const startEdit = (course) => {
    setEditingId(course.id);
    setTitle(course.title);
    setDescription(course.description);
  };

  const updateCourse = async () => {
    await api.put(`/courses/${editingId}`, {
      title,
      description,
    });

    setEditingId(null);
    setTitle("");
    setDescription("");
    loadCourses();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Курсы</h1>

      <div>
        <input
          placeholder="Название курса"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />

        <input
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />

        {editingId ? (
          <button onClick={updateCourse}>Сохранить изменения</button>
        ) : (
          <button onClick={createCourse}>Создать курс</button>
        )}
      </div>

      <hr />

      {courses.map((c) => (
        <div key={c.id} style={{ marginBottom: 15 }}>
          <Link to={`/course/${c.id}`}>
            <h3>📚 {c.title}</h3>
          </Link>

          <p>{c.description}</p>

          <button onClick={() => startEdit(c)}>
            ✏️ Редактировать
          </button>

          <button
            onClick={() => deleteCourse(c.id)}
            style={{ marginLeft: 10, color: "red" }}
          >
            🗑 Удалить
          </button>
        </div>
      ))}
    </div>
  );
}