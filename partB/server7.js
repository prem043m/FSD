const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));

let studentEnroll;
MongoClient.connect("mongodb://127.0.0.1:27017/studentEnroll").then((client) =>{
    studentEnroll = client.db("StudentEnrollDB").collection("enrollements");
    console.log("connected to db");
});

app.get("/", (req, res) => {
    let msg = req.query.msg;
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
    <form method="post" action="/complete">
      Student ID to Complete Course: <input name="id"><br>
      <button>Complete Course</button>
    </form> 
    <script>
        const msg = "${msg || ''}";
        if(msg) alert(msg);
    </script>
  `);
});

app.post("/add", async (req, res) => {
   const {studentId,name,course,duration,status} = req.body;
   await studentEnroll.insertOne({
    studentId : String(studentId),
    name : String(name),
    course : String(course),
    duration : String(duration),
    status : String(status)
   });
   res.redirect('/?msg=Enrollment Added successfully');
});

app.get("/active", async (req, res) => {
  const data = await studentEnroll.find({ status: "active" }).toArray();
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

app.post("/complete", async (req, res) => {
  const r = await studentEnroll.updateOne(
    { studentId: req.body.id },
    {$set : { status: "completed" } }
  );
  res.redirect("/?msg=" + (r.matchedCount  ? "Status Updated" : "Enrollment Not Found") );
});

app.listen(3000);
