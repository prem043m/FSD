const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let products;

// Connect to MongoDB (Native Driver)
MongoClient.connect("mongodb://127.0.0.1:27017")
  .then((client) => {
    products = client.db("productDB").collection("products");
    console.log("Connected to MongoDB");
  })
  .catch(err => console.error("MongoDB Error:", err));

// Home Page – Form
app.get("/", (req, res) => {
  res.send(`
    <h2>Product Management</h2>

    <form method="post" action="/add">
      Product ID: <input name="productId"><br>
      Name: <input name="name"><br>
      Price: <input name="price" type="number"><br>
      Discount: <input name="discount" type="number"><br>
      Stock: <input name="stock" type="number"><br>
      <button>Add</button>
    </form>

    <hr>
    <a href="/cheap">View Cheap Products</a>
  `);
});

// POST – Add Product
app.post("/add", async (req, res) => {
  if (!products) {
    return res.status(500).send("Database not connected");
  }

  const price = Number(req.body.price);
  const discount = Number(req.body.discount);
  const finalPrice = price - (price * discount) / 100;

  await products.insertOne({
    productId: String(req.body.productId),
    name: String(req.body.name),
    price: price,
    discount: discount,
    finalPrice: finalPrice,
    stock: Number(req.body.stock)
  });

  res.send(`
    <h3>Product Added</h3>
    <a href="/">Back</a>
  `);
});

// GET – Cheap Products
app.get("/cheap", async (req, res) => {
  const data = await products
    .find({ finalPrice: { $lt: 1000 } })
    .toArray();

  let html = `<h2>Cheap Products</h2>`;

  data.forEach(p => {
    html += `
      <p>
        Product ID: ${p.productId} <br>
        Name: ${p.name} <br>
        Price: ${p.price} <br>
        Discount: ${p.discount} % <br>
        Final Price: ${p.finalPrice} <br>
        Stock: ${p.stock} <br>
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
