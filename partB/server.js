const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let Complaints;
MongoClient.connect("mongodb://127.0.0.1:27017").then((client) => {
    Complaints = client.db("complaintDB2").collection("complaints");
    console.log("MongoDB Connected!..");
});

// Embedded HTML for the home page (no separate file needed)
app.get("/", (req, res) => {
    res.send(`
        <!doctype html>
        <html lang="en">
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Complaint Manager</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; }
                    h1 { font-size: 1.4rem; }
                    section { border: 1px solid #ddd; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; }
                    label { display:block; margin:.25rem 0 .1rem; font-weight:600; }
                    input, textarea { width: 100%; padding: .5rem; margin-bottom: .5rem; }
                    button { padding: .5rem .75rem; cursor: pointer; }
                    pre { background:#fafafa; padding:.75rem; overflow:auto; }
                    small { color:#666; }
                </style>
            </head>
            <body>
                <h1>Complaint Manager (Simple)</h1>

                <section>
                    <h2>Add Complaint</h2>
                    <form action="/add" method="post">
                        <label for="id">Complaint ID</label>
                        <input id="id" name="id" required />

                        <label for="user">User</label>
                        <input id="user" name="user" required />

                        <label for="issue">Issue</label>
                        <textarea id="issue" name="issue" rows="3" required></textarea>

                        <label for="status">Status <small>(default: pending)</small></label>
                        <input id="status" name="status" value="pending" />

                        <button type="submit">Add</button>
                    </form>
                    <small>Posts to /add using a simple HTML form.</small>
                </section>

                <section>
                    <h2>Update Status</h2>
                    <label for="uid">Complaint ID</label>
                    <input id="uid" />

                    <label for="ustatus">New Status</label>
                    <input id="ustatus" />

                    <button type="button" onclick="updateStatus()">Update</button>
                    <small>PUTs JSON to /update with { id, status }.</small>
                </section>

                <section>
                    <h2>View Pending</h2>
                    <button type="button" onclick="loadPending()">Load Pending</button>
                    <pre id="out">(no data yet)</pre>
                    <small>GETs /filter and shows the result.</small>
                </section>

                <script>
                    async function updateStatus(){
                        const id = document.getElementById('uid').value.trim();
                        const status = document.getElementById('ustatus').value.trim();
                        if(!id || !status){ alert('Please enter id and status'); return; }
                        try {
                            const res = await fetch('/update', {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ id, status })
                            });
                            alert(await res.text());
                        } catch(e){
                            alert('Update failed');
                        }
                    }

                    async function loadPending(){
                        const out = document.getElementById('out');
                        out.textContent = 'Loading...';
                        try {
                            const res = await fetch('/filter');
                            const data = await res.json();
                            out.textContent = JSON.stringify(data, null, 2);
                        } catch(e){
                            out.textContent = 'Failed to load';
                        }
                    }
                </script>
            </body>
        </html>
    `);
});

app.post("/add", async (req, res) => {
    const { id, user, issue, status } = req.body;
    await Complaints.insertOne({
        complaint_id: String(id),
        User: String(user),
        Status: status ? String(status) : "pending",
        Issue: String(issue),
    });
    res.redirect("/");
});

app.put("/update", async (req, res) => {
    const r = await Complaints.updateOne(
        { complaint_id: String(req.body.id) },
        { $set: { Status: String(req.body.status) } }
    );
    res.send(r.matchedCount ? "Status Updated" : "Not Found");
});

app.get("/filter", async (req, res) => {
    res.json(await Complaints.find({ Status: "pending" }).toArray());
});

app.listen(2000, () => console.log("Server is Running at http://localhost:2000"));