const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));

mongoose.connect("mongodb://localhost:27017/rmpdb")
.then( () => console.log("is connected"));

const emp = mongoose.model("emp",{
    emp_name : String,
    email : String,
    phone : String,
    hire_date : Date,
    job_title : String,
    salary : Number
});


app.get('/',(req,res) => {
    res.send(`
        <h3> Employee database </h3>
        <form action="/add" method="POST">
            Employee : <input type="text" name="emp_name"><br>
            email : <input type="email" name"email"><br>
            phone : <input type="text" name="phone" ><br>
            hire date : <input type="date" name="hire_date"><br>
            job title : <input type="text" name="job_title"><br>
            salary : <input type="number" name="salary"><br>
            <button type="submit">submit</button>
        </form>
        <br><br>
        <hr>
        <br>
            <a href ="/view">view having more than 50000 salary </a>
        <br>

    `);
});

app.post("/add", async(req,res) => {
    await emp.create(req.body);
    res.send(`<h3>added</h3>`);
});
app.get("/view", async(req,res) =>{
    const data = await emp.find({salary : { $gt : 50000}});
    let html = '<h3> employee data </h3>';
    data.forEach(e => {
        html += `
            <p>
            Name : ${e.emp_name}<br>
            email : ${e.email}<br>
            phone : ${e.phone}<br>
            hire date : ${e.hire_date}<br>
            job title : ${e.job_title}<br>
            salary ; ${e.salary}<br>
            </p>
            <hr>
        `
        });
        res.send(html);
});

app.listen(3333, () =>{
    console.log("http://localhost:3333");
})