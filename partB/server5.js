const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let students;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    students = client.db("studentDB5").collection("students");
    console.log("connected to database");
})

app.get("/", (req, res) => {
    let msg = req.query.msg;
  res.send(`
    <html>
        <head>
            <title>Student Manager</title>
            <style>
                body { font-family: Arial, sans-serif; padding : 20px; background : #f4f6f6;}
                h3 { color : #333;}
                form{ margin-bottom  : 20px;}
                input { margin-bottom : 10px; padding : 8px; width : 300px; border : 1px solid #ccc; border-radius : 6px;}
                button {padding : 10px 15px; background : #28a745; color : white; border : none ; border-radius : 6px; cursor : pointer;}
                button:hover{ background : #123};
            </style>
        </head>
        <body>
            <form method="post" action="/add">
                Name: <input name="name"><br>
                USN: <input name="usn"><br>
                Department: <input name="department"><br>
                Grade: <input name="grade"><br>
                <button>Add</button>
            </form>
                <hr>
                <h3> Update Student Grade </h3>
                Name : <input id="name"><br>
                New grade : <input id="grade"><br>
                <button type="button" onclick="updateGrade()">Update</button>
            <script>
                function updateGrade(){
                    const name = document.getElementById("name").value.trim();
                    const grade = document.getElementById("grade").value.trim();
                    if(!name || !grade){
                        alert("please enter valid name and grade");
                        return;
                    }
                    fetch("/update/" + encodeURIComponent(name) , {
                        method : "PUT",
                        headers : {"Content-Type" : "application/json"},
                        body : JSON.stringify({grade : grade})
                    })
                    .then(res => res.text())
                    .then(data => alert(data))
                    .catch(err => alert("update failed"));
                }
                const msg = "${msg || ''}";
                if(msg) alert(msg)
            </script>
            
            <br><br>
                <a href="/all">View All Students</a> 
        </body>
    </html>   
  `);
});

app.post("/add", async (req, res) => {
    const {name,usn,department,grade} = req.body;
    await students.insertOne({
        name : String(name),
        usn : String(usn),
        department : String(department),
        grade : String(grade)
    }) 
    res.redirect("/?msg=student added successfully")
});

app.put("/update/:name", async (req, res) => {
  const r = await students.updateOne(
    { name: req.params.name },
    {$set : { grade: req.body.grade }}
  );
  res.send(r.matchedCount ? "Grade Updated" : "student not found");
});

app.get("/all", async (req, res) => {
  const data = await students.find().toArray();
  let html = `All Students:<br><br>`;
  data.forEach(s => {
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
