const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/attendanceDB");

// Schema
const Student = mongoose.model("Student", {
    studentId: String,
    name: String,
    course: String,
    totalAttendance: Number,
    classesAttended: Number,
    attendancePercentage: Number
});

// Home page – Form
app.get("/", (req, res) => {
    res.send(`
        <h2>Attendance Management System</h2>
        <form method="post" action="/add">
            Student ID: <input name="studentId" required><br><br>
            Name: <input name="name" required><br><br>
            Course: <input name="course" required><br><br>
            Total Classes: <input name="totalAttendance" type="number" required><br><br>
            Classes Attended: <input name="classesAttended" type="number" required><br><br>
            <button type="submit">Submit</button>
        </form>
        <br>
        <a href="/low-attendance">View Students Below 75%</a>
    `);
});

// POST – Store student data
app.post("/add", async (req, res) => {
    const percentage =
        (req.body.classesAttended / req.body.totalAttendance) * 100;

    await Student.create({
        ...req.body,
        attendancePercentage: percentage
    });

    res.send(`
        <h3>Student Attendance Recorded</h3>
        <a href="/">Back</a>
    `);
});

// GET – Attendance below 75%
app.get("/low-attendance", async (req, res) => {
    const students = await Student.find({
        attendancePercentage: { $lt: 75 }
    });
    let html = `<h2>Students with Attendance Below 75%</h2><br>`; 
    students.forEach(s => {        
        html += `
        <p>
            Student ID: ${s.studentId} <br>
            Name: ${s.name} <br>
            Course: ${s.course} <br>
            Total Classes: ${s.totalAttendance} <br>
            Classes Attended: ${s.classesAttended} <br>
            Attendance Percentage: ${s.attendancePercentage.toFixed(2)} % <br><br>
        </p>
        <hr>
        `;
    });
    res.send(html);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
