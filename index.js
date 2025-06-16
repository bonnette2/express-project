const express = require('express');
const app = express();
const students = [];

// Middleware to parse JSON requests
app.use(express.json());

// Student class implementation
class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }

    getDetails() {
        return `name:${this.name}, grade:${this.grade}`;
    }
}

// POST route to add new student
app.post('/students', (req, res) => {
    const { name, grade } = req.body;
    
    // Input validation
    if (!name || typeof grade !== 'number') {
        return res.status(400).json({ error: 'Invalid student data. Name and numeric grade required.' });
    }
    
    const newStudent = new Student(name, grade);
    students.push(newStudent);
    res.status(201).json({ message: 'Student added successfully', student: newStudent.getDetails() });
});

// GET route to retrieve all students
app.get('/students', (req, res) => {
    const studentDetails = students.map(student => student.getDetails());
    res.json({ students: studentDetails });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});