const express = require("express");
const app = express();

app.get("/", (req,res) => {
    let msg = req.query.msg;
    res.send(`
        <h2> Departemnt Info </h2>
        <a href="/cse">CSE Department</a><br>
        <a href="/ece">ECE Department</a><br>
        <a href="/mech">MECH Department</a><br>
        <a href="/aiml">AI&ML Department</a><br>
        <script>
            const msg = "${msg || ''}";
            if(msg) alert(msg);
        </script>
        `);
});
app.get("/cse", (req, res) => {
  res.send(`<h1 style="color:white;background:blue;">Computer Science</h1>`);
});

app.get("/ece", (req, res) => {
  res.send(`<h1 style="color:black;background:yellow;">Electronics</h1>`);
});

app.get("/mech", (req, res) => {
  res.send(`<h1 style="color:white;background:green;">Mechanical</h1>`);
});

app.get("/aiml", (req,res) =>{
    res.send(`<h1 style ="color:white;background:red;">Artificial Intelligence</h1>`);
});
app.listen(3000 ,()=>  console.log("server started on http://localhost:3000"));

