const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let attendance;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    attendance = client.db("attendanceDB").collection("students");
    console.log("connected to db");
});

// Home page – Form
app.get("/", (req, res) => {
    let msg = req.query.msg || '';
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
        <script>
        const msg = "${msg || ''}"; 
        if(msg) alert(msg);
        </script>
    `);
});

// POST – Store student data
app.post("/add", async (req, res) => {
    const total = Number(req.body.totalAttendance);
    const attended = Number(req.body.classesAttended);
    const percentage = (attended / total) * 100;

    await attendance.insertOne({
        studentId: String(req.body.studentId),
        name: String(req.body.name),
        course: String(req.body.course),
        totalAttendance: total,
        classesAttended: attended,
        attendancePercentage: percentage
    });
    
    res.redirect("/?msg=Student attendance recorded successfully");
});

// GET – Attendance below 75%
app.get("/low-attendance", async (req, res) => {
    const students = await attendance.find({
        attendancePercentage: { $lt: 75 }
    }).toArray();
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
