
const studentService =
    require("../services/studentService");

async function getStudents(req, res) {
    try {
        const students =
            await studentService.getStudents();

        res.status(200).json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function addStudent(req, res) {
    try {
        const student =
            await studentService.addStudent(req.body);

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        if (error.status === 409 || error.code === 11000) {
            return res.status(409).json({
                message: "Student with this email already exists"
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    getStudents,
    addStudent
};
