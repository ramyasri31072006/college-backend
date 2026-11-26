
function validateStudent(req, res, next) {
    const {
        name,
        email,
        age,
        department
    } = req.body || {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        !Number.isInteger(age) ||
        age <= 0 ||
        typeof department !== "string" ||
        !department.trim()
    ) {
        return res.status(400).json({
            message: "Invalid student details"
        });
    }

    next();
}

module.exports = validateStudent;
