require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");

const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");

const storeRoutes = require("./routes/storeRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

const ownerRoutes = require("./routes/ownerRoutes");







const app = express();

app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Store Rating API Running");
});

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/owner", ownerRoutes);

// START SERVER
sequelize.sync().then(() => {
  console.log("Database Connected");

  app.listen(process.env.PORT, () => {
    console.log(`Server Running on ${process.env.PORT}`);
  });
});