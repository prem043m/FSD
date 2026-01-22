const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

let StudentForm;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    StudentForm = client.db("studentFormDB").collection("students");
    console.log("connected to database");
});

app.get('/', (req,res) =>{
    const msg = req.query.msg;
    res.send(`
        <h2> Student Form </h1>
        <form action="/add" method="POST">
            Student Name : <input type="text" name="Student_name"><br><br>
            USN : <input type="text" name="USN"><br><br>
            Semester : <input type="text" name="Semester"><br><br>
            Exam Fee : <input type="number" name="Exam_fee"><br><br>
            <button type="submit">ADD</button>
        </form>
        <br><br>
        <hr>
        <br>
        <a href="/view"> view the student who not paid yet </a><br>
        <hr>
        <br>
        <form action="/delete-unpaid?_method=DELETE" method="POST">
            <button type="submit">Delete Students with No Exam fee </button>
        </form>
        <script>
            const msg = "${msg || ''}";
            if (msg) alert(msg);
        </script>
    `);
})

app.post("/add", async (req,res) =>{
   const {Student_name, USN,Semester,Exam_fee} = req.body;
   await StudentForm.insertOne({
    Student_name : String(Student_name),
    USN : String(USN),
    Semester : String(Semester),
    Exam_fee : Number(Exam_fee)
   })
   res.redirect('/?msg=Student Added Successfully');
});

app.get("/view", async (req,res) =>{
    const data = await StudentForm.find({$or: [{Exam_fee :0}, {Exam_fee : null}]}).toArray();

    let html = '<h2> Students with pending exam fee </h2><br>';
    data.forEach(s => {     
        html += `
            <p>
                Name : ${s.Student_name}<br>
                USN : ${s.USN}</br>
                Semester : ${s.Semester}<br>
                Exam fee : ${s.Exam_fee}<br>
        `
    });
    html +=`<h3><a href="/"> Go Back </a> </h3>`
    res.send(html);
    
});

app.post("/delete-unpaid", async(req, res) =>{
    const r = await StudentForm.deleteMany({ $or : [{Exam_fee : 0},{Exam_fee : null}]});
    res.redirect('/?msg= ' + r.deletedCount + "unpaid Students deleted");
});
app.listen(3333,()=>{
    console.log("listening on http://localhost:3333");
});


