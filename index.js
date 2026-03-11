const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

const items = ["Apple", "Banana", "Orange"];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const newItem = req.body.item;
  if (newItem) {
    items.push(newItem);
  }
  res.json(items);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
