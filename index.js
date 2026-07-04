const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// =====================
// UPLOADS
// =====================

const uploadsDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

app.use("/uploads", express.static(uploadsDir));

app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "no file" });

  res.json({
    url: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

// =====================
// COURSES
// =====================

app.get("/courses", (req, res) => {
  db.all("SELECT * FROM courses", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/courses/:id", (req, res) => {
  db.get("SELECT * FROM courses WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json(err);
    res.json(row);
  });
});

app.post("/courses", (req, res) => {
  const { title, description } = req.body;

  db.run(
    "INSERT INTO courses (title, description) VALUES (?, ?)",
    [title, description],
    function () {
      res.json({
        id: this.lastID,
        title,
        description,
      });
    }
  );
});

app.put("/courses/:id", (req, res) => {
  const { title, description } = req.body;

  db.run(
    "UPDATE courses SET title = ?, description = ? WHERE id = ?",
    [title, description, req.params.id],
    function () {
      res.json({ success: true });
    }
  );
});

app.delete("/courses/:id", (req, res) => {
  db.run("DELETE FROM courses WHERE id = ?", [req.params.id], function () {
    res.json({ success: true });
  });
});

// =====================
// LESSONS
// =====================

// все уроки курса
app.get("/lessons/:courseId", (req, res) => {
  db.all(
    "SELECT * FROM lessons WHERE courseId = ?",
    [req.params.courseId],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

// один урок (НОВЫЙ)
app.get("/lesson/:id", (req, res) => {
  db.get(
    "SELECT * FROM lessons WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json(err);
      res.json(row);
    }
  );
});

// создать урок
app.post("/lessons", (req, res) => {
  const { courseId, title, content } = req.body;

  db.run(
    "INSERT INTO lessons (courseId, title, content) VALUES (?, ?, ?)",
    [courseId, title, content],
    function () {
      res.json({
        id: this.lastID,
        courseId,
        title,
        content,
      });
    }
  );
});

// РЕДАКТИРОВАНИЕ УРОКА
app.put("/lessons/:id", (req, res) => {
  const { title, content } = req.body;

  db.run(
    "UPDATE lessons SET title = ?, content = ? WHERE id = ?",
    [title, content, req.params.id],
    function () {
      res.json({ success: true });
    }
  );
});

// УДАЛЕНИЕ УРОКА
app.delete("/lessons/:id", (req, res) => {
  db.run(
    "DELETE FROM lessons WHERE id = ?",
    [req.params.id],
    function () {
      res.json({ success: true });
    }
  );
});

// =====================

app.get("/", (req, res) => {
  res.send("LMS server работает");
});

app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});