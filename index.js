require("dotenv").config();

const express = require("express");
const app = express();
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.listen(3000, () => console.log("Server up"));
