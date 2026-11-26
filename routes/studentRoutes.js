
const express = require("express");

const router = express.Router();

const studentController =
    require("../controllers/studentController");

const validateStudent =
    require("../middleware/validateStudent");

// GET all students
router.get(
    "/",
    studentController.getStudents
);

// POST new student
router.post(
    "/",
    validateStudent,
    studentController.addStudent
);

module.exports = router;
