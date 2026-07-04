const express = require("express");
const router = express.Router();

let courses = [];
let id = 1;

// GET all
router.get("/", (req, res) => {
  res.json(courses);
});

// CREATE
router.post("/", (req, res) => {
  const course = {
    id: id++,
    title: req.body.title,
    description: req.body.description
  };

  courses.push(course);
  res.json(course);
});

// UPDATE
router.put("/:id", (req, res) => {
  const course = courses.find(c => c.id == req.params.id);

  if (!course) {
    return res.status(404).json({ error: "Not found" });
  }

  course.title = req.body.title;
  course.description = req.body.description;

  res.json(course);
});

// DELETE
router.delete("/:id", (req, res) => {
  courses = courses.filter(c => c.id != req.params.id);
  res.json({ success: true });
});

module.exports = router;