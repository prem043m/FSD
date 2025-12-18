const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/courseDB");

const Enrollment = mongoose.model("Enrollment", {
  studentId: String,
  name: String,
  course: String,
  duration: String,
  status: String
});

app.get("/", (req, res) => {
  res.send(`
    <form method="post" action="/add">
      Student ID: <input name="studentId"><br>
      Name: <input name="name"><br>
      Course: <input name="course"><br>
      Duration: <input name="duration"><br>
      Status: <input name="status"><br>
      <button>Add</button>
    </form>

    <br><br>
        <a href="/active">View Active Enrollments</a>
    <hr>
    <form method="post" action="/complete/:id">
      Student ID to Complete Course: <input name="id"><br>
      <button>Complete Course</button>
    </form> 
  `);
});

app.post("/add", async (req, res) => {
  await Enrollment.create(req.body);
  res.send("Enrollment Added");
});

app.get("/active", async (req, res) => {
  const data = await Enrollment.find({ status: "active" });
  let html = `Active Enrollments:<br><br>`;
    data.forEach(e =>{
        html += `
        <p>
          Student ID: ${e.studentId} <br>
          Name: ${e.name} <br>
          Course: ${e.course} <br>
          Duration: ${e.duration} <br>
          Status: ${e.status} <br><br>
        </p>
          <hr>
        `;
    });
    res.send(html);
});

app.post("/complete/:id", async (req, res) => {
  await Enrollment.updateOne(
    { studentId: req.params.id },
    { status: "completed" }
  );
  res.send("Status Updated");
});

app.listen(3000);
