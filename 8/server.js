const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/productDB");

const Product = mongoose.model("Product", {
  productId: String,
  name: String,
  price: Number,
  discount: Number,
  finalPrice: Number,
  stock: Number
});

app.get("/", (req, res) => {
  res.send(`
    <form method="post" action="/add">
      Product ID: <input name="productId"><br>
      Name: <input name="name"><br>
      Price: <input name="price"><br>
      Discount: <input name="discount"><br>
      Stock: <input name="stock"><br>
      <button>Add</button>
    </form>
    <hr>
    <br><br>
        <a href="/cheap">View Cheap Products</a>
  `);
});

app.post("/add", async (req, res) => {
  const finalPrice =
    req.body.price - (req.body.price * req.body.discount) / 100;

  await Product.create({ ...req.body, finalPrice });
  res.send("Product Added");
});

app.get("/cheap", async (req, res) => {
  const products = await Product.find({ finalPrice: { $lt: 1000 } });
    let html = `Cheap Products:<br><br>`; 
    products.forEach(p =>{
        html += `
        <p>
          Product ID: ${p.productId} <br>
          Name: ${p.name} <br>
          Price: ${p.price} <br>
          Discount: ${p.discount} % <br>
          Final Price: ${p.finalPrice} <br>
          Stock: ${p.stock} <br><br>
        </p>
          <hr>
        `;
    });
    res.send(html); 
});

app.listen(3000);
