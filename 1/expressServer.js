const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

mongoose.connect("mongodb://localhost:27017/ComplaintDB")
.then(() => console.log("db is connected"))
.catch(err => console.log(err));
const Complaint = mongoose.model("Complaint",{
    ComplaintID : String,
    UserName : String,
    Issue: String,
    Status: {
        type: String,
        default : "Pending"
    }
});

app.get("/", (req,res) =>{
    res.send(`
        <h2>complaint Managament</h2>
        <h3> add the complainte </h3>
        <form action="/add" method="POST">
            Complaint ID : <input type="text" name="ComplaintID"><br><br>
            User Name : <input type="text" name="UserName"><br><br>
            Issue : <input type="text" name="Issue"><br><br>
            <button type="submit" >submit</button><br>
        </form>  
        <hr>
        <br>
        <h3> update the status </h3>
        Complaint Id : <input type="text" id="compid"><br><br>
        new Status : <input type="text" id="status"><br><br>
        <button type="button" onclick="updateStatus()">UPdate</button><br><br>
        <script>
            function updateStatus(){
                const id = document.getElementById("compid").value;
                const status = document.getElementById("status").value;

                fetch("/update/" + id,{
                    method : "PUT",
                    headers : {"Content-Type" : "application/json"},
                    body : JSON.stringify({status})
                })
                .then(res => res.text())
                .then(data => alert(data));
            }   
        </script>

        <br><br>
        <a href="/view">view the pending Complaints</a>
    `);
});

app.post("/add",async (req,res)=>{
    await Complaint.create(req.body);
    res.send(`<h3>Complaint Added </h3> <a href="/">Back<a>`);
});

app.put("/update/:id", async (req,res)=>{
    await Complaint.updateOne(
        {ComplaintID : req.params.id},
        {Status : req.body.status }
    );
    res.send("status Updated");
});

app.get("/view", async (req,res) =>{
    const complaints = await Complaint.find({Status : "Pending"});

    let html ="<h3> Pending Complaints</h3>";

    complaints.forEach(c => {
        html += `
            <p>
                ID : ${c.ComplaintID}<br>
                User : ${c.UserName}><br>
                Issue : ${c.Issue}<br>
                Status : ${c.Status}<br>
            </p>
            <hr>
        `;
    });
    html += '<a href="/"> Back </a>';
    res.send(html);
});

app.listen(3220, () => {
    console.log("this server is running on port http://localhost:3220");
})

