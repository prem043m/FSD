const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let students;
MongoClient.connect("mongodb://127.0.0.1:27017")
  .then((client) => {
    students = client.db("examDB").collection("students");
    console.log("Connected to MongoDB");
  })
  .catch(err => console.error("MongoDB Error:", err));

// Home Page – Form
app.get("/", (req, res) => {
    let msg = req.query.msg || '';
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
        <script>
        const msg = "${msg || ''}"; 
        if(msg) alert(msg);
        </script> 
    `);
});

// POST – Add Student
app.post("/add", async (req, res) => {
    const marks = Number(req.body.marks);
    const status = marks < 20 ? "Not Eligible" : "Elgible";

    await students.insertOne({
        studentId : String(req.body.studentId),
        name : String(req.body.name),
        subject : String(req.body.subject),
        marks : marks,
        eligibilityStatus : status
    })
    res.redirect("/?msg=Student added successfully");
});

// GET – Not Eligible Students
app.get("/not-eligible", async (req, res) => {
    const data= await students.find({
        eligibilityStatus: "Not Eligible"
    }).toArray();

    let html = `<h2>Not Eligible Students</h2><br>`; 
    data.forEach(s => {        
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
