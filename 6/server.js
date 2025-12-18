const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB");

const Hospital = mongoose.model("Hospital", {
  hospitalId: String,
  name: String,
  location: String,
  totalBeds: Number,
  occupiedBeds: Number
});

app.get("/", (req, res) => {
  res.send(`
    <form method="post" action="/add">
      Hospital ID: <input name="hospitalId"><br>
      Name: <input name="name"><br>
      Location: <input name="location"><br>
      Total Beds: <input name="totalBeds"><br>
      Occupied Beds: <input name="occupiedBeds"><br>
      <button>Add</button>
    </form>

    <br><br>
        <a href="/critical">View Critical Hospitals</a>
    <hr>
    <form method="post" action="/admit/:id">
      Hospital ID to Admit Patient: <input name="id"><br>
      <button>Admit Patient</button>
    </form> 
  `);
});

app.post("/add", async (req, res) => {
  await Hospital.create(req.body);
  res.send("Hospital Added");
});

app.get("/critical", async (req, res) => {
  const data = await Hospital.find({
    $expr: { $lt: [{ $subtract: ["$totalBeds", "$occupiedBeds"] }, 10] }
  });
  let html = `Critical Hospitals:<br><br>`;
  data.forEach(h =>{
    html += `
    <p>
      Hospital ID: ${h.hospitalId} <br>
      Name: ${h.name} <br>
      Location: ${h.location} <br>
      Total Beds: ${h.totalBeds} <br>
      Occupied Beds: ${h.occupiedBeds} <br><br>
    </p>
      <hr>
    `;

  })
  res.send(html);
});

app.post("/admit/:id", async (req, res) => {
  await Hospital.updateOne(
    { hospitalId: req.params.id },
    { $inc: { occupiedBeds: 1 } }
  );
  res.send("Patient Admitted");
});

app.listen(3000);
