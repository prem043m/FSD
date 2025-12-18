const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

mongoose.connect("mongodb://localhost:27017/examsdb")
.then(() => console.log("is connected to db"));
const Student= mongoose.model("Complaint",{
    Student_name : String,
    USN : String,
    Semester : String,
    Exam_fee : Number
});

app.get('/', (req,res) =>{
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

    `);
})

app.post("/add", async (req,res) =>{
    await Student.create(req.body);
    res.send(`<h3> added successfully</h3> <a href="/">Go Back</a>`);
});

app.get("/view", async (req,res) =>{
    const data = await Student.find({$or: [{Exam_fee :0}, {Exam_fee : null}]});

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
    html +=`<h3> Go Back </h3>`
    res.send(html);
});

app.post("/delete-unpaid", async(req, res) =>{
    await Student.deleteMany({ $or : [{Exam_fee : 0},{Exam_fee : null}]});
    res.send(`<p>unpaid studentds deleted</p> <a href="/" > Go Back</a>`);
})
app.listen(3333,()=>{
    console.log("listening on http://localhost:3333");
});


