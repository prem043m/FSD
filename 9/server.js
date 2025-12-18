const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/studentFilterDB");

// Schema
const Student = mongoose.model("Student", {
    username: String,
    branch: String,
    semester: Number
});

// Home page with form
app.get("/", (req, res) => {
    res.send(`
        <h2>Add Student</h2>
        <form method="post" action="/add">
            User Name: <input name="username" required><br><br>
            Branch: <input name="branch" required><br><br>
            Semester: <input name="semester" type="number" required><br><br>
            <button type="submit">Submit</button>
        </form>
        <br>
        <a href="/cse6">View CSE 6th Semester Students</a>
    `);
});

// POST: Add student
app.post("/add", async (req, res) => {
    await Student.create(req.body);
    res.send("<h3>Student Added Successfully</h3><a href='/'>Go Back</a>");
});

// GET: CSE + 6th Semester
app.get("/cse6", async (req, res) => {
    const students = await Student.find({
        branch: "CSE",
        semester: 6
    });
    let html = `<h2>CSE 6th Semester Students</h2><br>`;
    students.forEach(s => {
        html += `
            <p>
                User Name: ${s.username} <br>
                Branch: ${s.branch} <br>
                Semester: ${s.semester} <br><br>
            </p>
            <hr>
        `;
    });
    res.send(html);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
