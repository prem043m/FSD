const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/studentsdbs");

const Student = mongoose.model("Student", {
  name: String,
  usn: String,
  department: String,
  grade: String
});

app.get("/", (req, res) => {
  res.send(`
    <form method="post" action="/add">
      Name: <input name="name"><br>
      USN: <input name="usn"><br>
      Department: <input name="department"><br>
      Grade: <input name="grade"><br>
      <button>Add</button>
    </form>
    <hr>
    <h3> Update Student Grade </h3>
    Name : <input id="Name"><br>
    New grade : <input id="Grade"><br>
    <button type="button" onclick="updateGrade()">Update</button>
    <script>
        function updateGrade(){
            const name = document.getElementById("Name").value;
            const grade = document.getElementById("Grade").value;
            fetch("/update/" + name , {
                method : "PUT",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify({grade})
            })
            .then(res => res.text())
            .then(data => alert(data));
        }
    </script>
    
     <br><br>
        <a href="/all">View All Students</a>    
  `);
});

app.post("/add", async (req, res) => {
  await Student.create(req.body);
  res.send("Student Added");
});

app.put("/update/:name", async (req, res) => {
  await Student.updateOne(
    { name: req.params.name },
    { grade: req.body.grade }
  );
  res.send("Grade Updated");
});

app.get("/all", async (req, res) => {
  const students = await Student.find();
  let html = `All Students:<br><br>`;
  students.forEach(s => {
    html += `
    <p>
      Name: ${s.name} <br>
      USN: ${s.usn} <br>
      Department: ${s.department} <br>
      Grade: ${s.grade} <br><br>
    </p>
    <hr>
    `;
  });
  res.send(html);
});

app.listen(3000);
