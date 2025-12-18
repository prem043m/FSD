const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/internshipDB");

const Internship = mongoose.model("Internship", {
  studentId: String,
  name: String,
  company: String,
  duration: String,
  status: String
});

app.get("/", (req, res) => {
  res.send(`
    <form method="post" action="/add">
      Student ID: <input name="studentId"><br>
      Name: <input name="name"><br>
      Company: <input name="company"><br>
      Duration: <input name="duration"><br>
      Status: <input name="status"><br>
      <button>Add</button>
    </form>
    <hr>
    <h3> update the course status </h3>
    Name : <input name= "Name"><br>
    <button type="button" onclick="updateStatus">update</button>
    <script>
        function updateStatus(){
            const name = document.getElementById("Name");
            fetch("complete" + id, {
                method : "PUT",
                headers : "{Content-Type" : "application/json"},
                body : JSON.stringify({"status"})
            })
                .then(res => res.text())
                .then(data => alert(data));
        }
    </script>

     <br><br>
        <a href="/infosys">view</a>
  `);
});

app.post("/add", async (req, res) => {
  await Internship.create(req.body);
  res.send("Internship Added");
});

app.get("/infosys", async (req, res) => {
  const data = await Internship.find({ company: "Infosys" });
  let html = `info`;
  data.forEach(i=>{
     html += `
      Student ID: ${i.studentId} <br>
      Name: ${i.name} <br>
      Company: ${company}<br>
      Duration: ${duration}<br>
      Status: ${status}<br>
     `
  });
  res.send(html);
});

app.put("complete/:id",async(req,res)=>{
    await Internship.updateOne(
        {studentId :req.params.id},
        {status: "Completed"}
    );
    res.send("status updated");
})

app.listen(3000);
