require("dotenv").config();

const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

/* ROUTES */
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

/* TEST */
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

/* ERROR HANDLER */
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});