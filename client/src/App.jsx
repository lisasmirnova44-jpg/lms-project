import { Routes, Route } from "react-router-dom";
import Courses from "./pages/Courses";
import CoursePage from "./pages/CoursePage";
import LessonPage from "./pages/LessonPage";
import Employee from "./pages/Employee";

export default function App() {
  return (
    <Routes>
      {/* АДМИН */}
      <Route path="/admin" element={<Courses />} />

      {/* СОТРУДНИК */}
      <Route path="/" element={<Employee />} />

      {/* КУРС */}
      <Route path="/course/:id" element={<CoursePage />} />

      {/* УРОК */}
      <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
    </Routes>
  );
}