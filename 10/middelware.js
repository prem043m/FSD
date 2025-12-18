const express = require("express");
const app = express();

let  vistorCount = 0;

function logger(req,res,next){
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
}

function visitCounter(req,res,next){
    vistorCount++;
    req.visits = vistorCount;
    next();
}

app.use(logger);
app.use(visitCounter)

app.get("/", (req,res) => {
    res.send(`
        <h1>Welcome to our site!</h1>
        <p>You are visitor number: ${req.visits}</p>
    `);
});

app.get("/about", (req,res) => {
    res.send(`
        <h1>About Us</h1>
        <p>This is the about page. You are visitor number: ${req.visits}</p>
    `);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});