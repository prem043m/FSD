const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));

let InternshipDB;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    InternshipDB = client.db("internshipDB").collection("internships");
    console.log("connected to database");
})
 
app.get("/", (req, res) => {
  let msg = req.query.msg || "";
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
    Name : <input name= "Name" id="uid"><br>
    <button type="button" onclick="updateStatus()">update</button>

    <hr>
    <a href="/infosys">View Interns of Infosys</a>
    <hr>
    <a href="/view">View All Internships</a>
    <script>
        function updateStatus(){
            const id = document.getElementById("uid").value.trim();
            if(!id){
                alert("Please enter a valid Student ID");
            }
            fetch("/complete/" + id, {
                method : "PUT",
                headers : {"Content-Type" : "application/json"},
            })
                .then(res => res.text())
                .then(data => alert(data));
        }
        const msg = "${msg || ''}";
        if(msg) alert(msg)
    </script>

  `);
});

app.post("/add", async (req, res) => {
   const { studentId, name, company, duration, status } = req.body;
   await InternshipDB.insertOne({
    studentId : String(studentId),
    name : String(name),
    company : String(company),
    duration : String(duration),
    status : String(status)
   });
   res.redirect("/?msg= Internship Added successfully");
});

app.get("/infosys", async (req, res) => {
  const data = await InternshipDB.find({ company: "Infosys" }).toArray();
  let html = `info`;
  data.forEach(i=>{
     html += `
      Student ID: ${i.studentId} <br>
      Name: ${i.name} <br>
      Company: ${i.company}<br>
      Duration: ${i.duration}<br>
      Status: ${i.status}<br>
     `
  });
  html += `<a href="/">Go Back</a>`;
  res.send(html);
});

app.get("/view", async (req, res) => {
  const data = await InternshipDB.find().toArray();
  let html = `info`;
  data.forEach(i=>{
     html += `
      Student ID: ${i.studentId} <br>
      Name: ${i.name} <br>
      Company: ${i.company}<br>
      Duration: ${i.duration}<br>
      Status: ${i.status}<br>
     `
  });
  html += `<a href="/">Go Back</a>`;
  res.send(html);
});

app.put("/complete/:id",async(req,res)=>{
    const r = await InternshipDB.updateOne(
        {studentId :req.params.id},
        { $set : {status: "Completed"} } 
    );
    res.send(r.matchedCount? "status updated": "not found");
})

app.listen(3000);
