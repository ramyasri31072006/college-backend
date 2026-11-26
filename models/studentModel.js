
const { getDB } = require("../config/db");

async function getAllStudents() {
    return await getDB()
        .collection("students")
        .find({})
        .toArray();
}

async function createStudent(student) {
    const result = await getDB()
        .collection("students")
        .insertOne(student);

    return {
        ...student,
        _id: result.insertedId
    };
}

async function findByEmail(email) {
    return await getDB()
        .collection("students")
        .findOne({ email });
}

module.exports = {
    getAllStudents,
    createStudent,
    findByEmail
};
