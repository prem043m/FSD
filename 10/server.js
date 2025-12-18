const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/startupDB");

// Schema
const Startup = mongoose.model("Startup", {
    startupId: String,
    teamName: String,
    title: String,
    domain: String,
    funding: Number
});

// Home page – Form
app.get("/", (req, res) => {
    res.send(`
        <h2>Student Startup Idea Portal</h2>
        <form method="post" action="/add">
            ID: <input name="startupId" required><br><br>
            Team Name: <input name="teamName" required><br><br>
            Title: <input name="title" required><br><br>
            Domain: <input name="domain" required><br><br>
            Funding Required (₹): <input name="funding" type="number" required><br><br>
            <button type="submit">Submit</button>
        </form>
        <br>
        <a href="/edtech">View EdTech Ideas (Funding > 5 Lakhs)</a>
    `);
});

// POST – Store startup idea
app.post("/add", async (req, res) => {
    await Startup.create(req.body);
    res.send(`
        <h3>Startup Idea Stored Successfully</h3>
        <a href="/">Back</a>
    `);
});

// GET – EdTech + Funding > 5 Lakhs
app.get("/edtech", async (req, res) => {
    const ideas = await Startup.find({
        domain: "EdTech",
        funding: { $gt: 500000 }
    });

   html = `<h2>EdTech Startup Ideas (Funding > ₹5 Lakhs)</h2><br>`; 
    ideas.forEach(i => {        
        html += `
        <p>
            ID: ${i.startupId} <br>
            Team Name: ${i.teamName} <br>
            Title: ${i.title} <br>
            Domain: ${i.domain} <br>
            Funding Required: ₹${i.funding} <br><br>
        </p>
        <hr>
        `;
    });
    res.send(html); 
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
