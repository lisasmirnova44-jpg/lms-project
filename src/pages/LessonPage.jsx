import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function LessonPage() {
  const { courseId, lessonId } = useParams();

  const [lesson, setLesson] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    loadLesson();
    loadProgress();
  }, [courseId, lessonId]);

  const loadLesson = async () => {
    const res = await api.get(`/lessons/${courseId}`);
    const found = res.data.find(
      (l) => String(l.id) === String(lessonId)
    );

    setLesson(found);
  };

  const loadProgress = () => {
    const saved = JSON.parse(localStorage.getItem("progress") || "{}");
    setDone(!!saved[lessonId]);
  };

  const markDone = () => {
    const saved = JSON.parse(localStorage.getItem("progress") || "{}");
    saved[lessonId] = true;
    localStorage.setItem("progress", JSON.stringify(saved));
    setDone(true);
  };

  if (!lesson) {
    return <div style={{ padding: 30 }}>Загрузка...</div>;
  }

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "40px auto",
        padding: 30,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 10px 25px rgba(0,0,0,.08)"
      }}
    >
      <Link to={`/course/${courseId}`}>
        ← Вернуться к курсу
      </Link>

      <h1 style={{ marginTop: 25 }}>
        {lesson.title}
      </h1>

      <hr style={{ margin: "25px 0" }} />

      <div
        dangerouslySetInnerHTML={{
          __html: lesson.content || ""
        }}
      />

      <hr style={{ margin: "35px 0" }} />

      {!done ? (
        <button
          onClick={markDone}
          style={{
            padding: "12px 28px",
            fontSize: 17,
            cursor: "pointer"
          }}
        >
          ✅ Отметить урок пройденным
        </button>
      ) : (
        <div
          style={{
            color: "green",
            fontWeight: "bold",
            fontSize: 20
          }}
        >
          ✔ Урок пройден
        </div>
      )}
    </div>
  );
}