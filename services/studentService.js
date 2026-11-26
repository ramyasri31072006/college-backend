
const Student = require("../models/studentModel");

async function getStudents() {
    return await Student.getAllStudents();
}

async function addStudent(data) {

    const email = data.email.trim().toLowerCase();

    const existingStudent = await Student.findByEmail(email);

    if (existingStudent) {
        const error = new Error("Student with this email already exists");

        error.status = 409;
        throw error;
    }

    const student = {
        name: data.name,
        email: email,
        age: data.age,
        department: data.department,
        createdAt: new Date()
    };

    return await Student.createStudent(student);
}

module.exports = {
    getStudents,
    addStudent
};
