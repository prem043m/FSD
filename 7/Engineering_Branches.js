const express = require("express");
const app = express();

app.get("/cse", (req, res) => {
  res.send(`<h1 style="color:white;background:blue;">Computer Science</h1>`);
});

app.get("/ece", (req, res) => {
  res.send(`<h1 style="color:black;background:yellow;">Electronics</h1>`);
});

app.get("/mech", (req, res) => {
  res.send(`<h1 style="color:white;background:green;">Mechanical</h1>`);
});

app.listen(3000);
