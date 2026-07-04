const router = require("express").Router();
const db = require("../db/db");

// создать урок
router.post("/", (req, res) => {
  const { courseId, title, content } = req.body;

  db.run(
    "INSERT INTO lessons (courseId, title, content) VALUES (?, ?, ?)",
    [courseId, title, content],
    function (err) {
      if (err) return res.status(500).send(err);

      res.send({
        id: this.lastID,
        courseId,
        title,
        content
      });
    }
  );
});

// получить уроки курса
router.get("/:courseId", (req, res) => {
  db.all(
    "SELECT * FROM lessons WHERE courseId = ?",
    [req.params.courseId],
    (err, rows) => {
      if (err) return res.status(500).send(err);
      res.send(rows);
    }
  );
});

module.exports = router;