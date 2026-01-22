const express = require("express");
const {MongoClient} = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let HospitalDB;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) =>{
    HospitalDB = client.db("hospitalDB1").collection("hospitals");
    console.log("connected to db");
});


app.get("/", (req, res) => {
    let msg = req.query.msg;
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
    <form method="post" action="/admit">
      Hospital ID to Admit Patient: <input name="hospitalId"><br>
      <button>Admit Patient</button>
    </form> 
    <script>
        const msg = "${msg || ''}";
        if(msg) alert(msg);
    </script>
  `);
});

app.post("/add", async (req, res) => {
   const {hospitalId, name,location,totalBeds,occupiedBeds} = req.body;
   await HospitalDB.insertOne({
    hospitalId : String(hospitalId),
    name : String(name),
    location : String(location),
    totalBeds : Number(totalBeds),
    occupiedBeds : Number(occupiedBeds)
   })
   res.redirect('/?msg=Hospital Added succcessfully');
});

app.get("/critical", async (req, res) => {
  const data = await HospitalDB.find({
    $expr: { $lt: [{ $subtract: ["$totalBeds", "$occupiedBeds"] }, 10] }
  }).toArray();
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

app.post("/admit", async (req, res) => {
  const r = await HospitalDB.updateOne(
    { hospitalId: req.body.hospitalId },
    { $inc: { occupiedBeds: 1 } }
  );
  res.redirect("/?msg=" + ( r.matchedCount ? "Patient Admitted" : "Not Admitted"));
});

app.listen(3000);
