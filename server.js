const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const products = [
  {
    id: 1,
    title: "Laptop",
    price: 50000,
    image: "https://via.placeholder.com/200"
  },
  {
    id: 2,
    title: "Phone",
    price: 20000,
    image: "https://via.placeholder.com/200"
  }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log("Server Running");
});