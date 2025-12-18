const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/examDB");

// Schema
const Student = mongoose.model("Student", {
    studentId: String,
    name: String,
    subject: String,
    marks: Number,
    eligibilityStatus: String
});

// Home Page – Form
app.get("/", (req, res) => {
    res.send(`
        <h2>Exam Management System</h2>
        <form method="post" action="/add">
            Student ID: <input name="studentId" required><br><br>
            Name: <input name="name" required><br><br>
            Subject: <input name="subject" required><br><br>
            Marks: <input name="marks" type="number" required><br><br>
            <button type="submit">Submit</button>
        </form>
        <br>
        <a href="/not-eligible">View Not Eligible Students</a>
    `);
});

// POST – Add Student
app.post("/add", async (req, res) => {
    const status = req.body.marks < 20 ? "Not Eligible" : "Eligible";

    await Student.create({
        ...req.body,
        eligibilityStatus: status
    });

    res.send(`
        <h3>Student Record Saved</h3>
        <a href="/">Back</a>
    `);
});

// GET – Not Eligible Students
app.get("/not-eligible", async (req, res) => {
    const students = await Student.find({
        eligibilityStatus: "Not Eligible"
    });

    let html = `<h2>Not Eligible Students</h2><br>`; 
    students.forEach(s => {        
        html += `
        <p>
            Student ID: ${s.studentId} <br>
            Name: ${s.name} <br>
            Subject: ${s.subject} <br>
            Marks: ${s.marks} <br>
            Eligibility Status: ${s.eligibilityStatus} <br><br>
        </p>
        <hr>
        `;
    });
    res.send(html);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
