const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));

let EmployeeDB;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    EmployeeDB = client.db("employeeDB1").collection("employees");
    console.log("connected to database");
})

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
    const {emp_name, email, phone, hire_date, job_title,salary} = req.body;
    await EmployeeDB.insertOne({
        emp_name : String(emp_name),
        email : String(email),
        phone : String(phone),
        hire_date : Date(hire_date),
        job_title : String(job_title),
        salary : Number(salary)
    });
    res.redirect("/");
});
app.get("/view", async(req,res) =>{
    const data = await EmployeeDB.find({salary : { $gt : 50000}}).toArray();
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