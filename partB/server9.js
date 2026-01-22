const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


let studentFilter;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) =>{
    studentFilter = client.db("studentFilterDB").collection("students");
    console.log("connected to db");
})

// Home page with form
app.get("/", (req, res) => {
    let msg = req.query.msg;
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
        <script>
            const msg = "${msg || ''}";
            if(msg alert(msg);
        </script>
    `);
});

// POST: Add student
app.post("/add", async (req, res) => {
    const{username, branch, semester} = req.body;
    await studentFilter.insertOne({
        username : String(username),
        branch : String(branch),
        semester : Number(semester)
    });
    res.redirect("/?msg=student added successfully");
});

// GET: CSE + 6th Semester
app.get("/cse6", async (req, res) => {
    const students = await studentFilter.find({
        branch: "CSE",
        semester: 6
    }).toArray();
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
