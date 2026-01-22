const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let startups;

// Connect to MongoDB (Native Driver)
MongoClient.connect("mongodb://127.0.0.1:27017")
  .then((client) => {
    startups = client.db("startupDB").collection("startups");
    console.log("Connected to MongoDB");
  })
  .catch(err => console.error("MongoDB Error:", err));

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
  if (!startups) {
    return res.status(500).send("Database not connected");
  }

  await startups.insertOne({
    startupId: String(req.body.startupId),
    teamName: String(req.body.teamName),
    title: String(req.body.title),
    domain: String(req.body.domain),
    funding: Number(req.body.funding)
  });

  res.send(`
    <h3>Startup Idea Stored Successfully</h3>
    <a href="/">Back</a>
  `);
});

// GET – EdTech + Funding > 5 Lakhs
app.get("/edtech", async (req, res) => {
  const ideas = await startups
    .find({ domain: "EdTech", funding: { $gt: 500000 } })
    .toArray();

  let html = `<h2>EdTech Startup Ideas (Funding > ₹5 Lakhs)</h2>`;

  ideas.forEach(i => {
    html += `
      <p>
        ID: ${i.startupId} <br>
        Team Name: ${i.teamName} <br>
        Title: ${i.title} <br>
        Domain: ${i.domain} <br>
        Funding Required: ₹${i.funding} <br>
      </p>
      <hr>
    `;
  });

  html += `<a href="/">Go Back</a>`;
  res.send(html);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
