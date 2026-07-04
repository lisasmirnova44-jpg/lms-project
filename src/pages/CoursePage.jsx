import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function CoursePage() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editId, setEditId] = useState(null);

  // =====================
  // LOAD
  // =====================

  const loadCourse = async () => {
    const res = await api.get(`/courses/${id}`);
    setCourse(res.data);
  };

  const loadLessons = async () => {
    const res = await api.get(`/lessons/${id}`);
    setLessons(res.data);
  };

  useEffect(() => {
    loadCourse();
    loadLessons();
  }, [id]);

  // =====================
  // CREATE / UPDATE LESSON
  // =====================

  const saveLesson = async () => {
    if (editId) {
      await api.put(`/lessons/${editId}`, {
        title,
        content,
      });
    } else {
      await api.post("/lessons", {
        courseId: id,
        title,
        content,
      });
    }

    setTitle("");
    setContent("");
    setEditId(null);
    loadLessons();
  };

  // =====================
  // EDIT
  // =====================

  const startEdit = (lesson) => {
    setEditId(lesson.id);
    setTitle(lesson.title);
    setContent(lesson.content);
  };

  // =====================
  // DELETE
  // =====================

  const deleteLesson = async (lessonId) => {
    await api.delete(`/lessons/${lessonId}`);
    loadLessons();
  };

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">← назад</Link>

      <h1>{course?.title}</h1>
      <p>{course?.description}</p>

      <hr />

      {/* ===================== */}
      {/* FORM */}
      {/* ===================== */}

      <h2>{editId ? "Редактировать урок" : "Новый урок"}</h2>

      <input
        placeholder="Название урока"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="Контент урока"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        style={{ width: "100%", marginTop: 10 }}
      />

      <br />

      <button onClick={saveLesson}>
        {editId ? "Сохранить изменения" : "Создать урок"}
      </button>

      {editId && (
        <button
          onClick={() => {
            setEditId(null);
            setTitle("");
            setContent("");
          }}
          style={{ marginLeft: 10 }}
        >
          Отмена
        </button>
      )}

      <hr />

      {/* ===================== */}
      {/* LESSON LIST */}
      {/* ===================== */}

      <h2>Уроки</h2>

      {lessons.length === 0 && <p>Уроков пока нет</p>}

      {lessons.map((l) => (
        <div
          key={l.id}
          style={{
            padding: 10,
            border: "1px solid #ddd",
            marginBottom: 10,
          }}
        >
          <h3>{l.title}</h3>

          <p>{l.content}</p>

          <button onClick={() => startEdit(l)}>✏️ редактировать</button>

          <button
            onClick={() => deleteLesson(l.id)}
            style={{ marginLeft: 10 }}
          >
            🗑 удалить
          </button>
        </div>
      ))}
    </div>
  );
}