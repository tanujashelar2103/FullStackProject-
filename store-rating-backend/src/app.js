const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/rating", require("./routes/rating"));

// Test route
app.get("/", (req, res) => res.send("Backend is running!"));

// Sync DB and start server
const { User, Store, Rating } = require("./models");

sequelize.sync({ alter: true })
  .then(() => console.log("Database synced"))
  .catch(err => console.error("DB sync error:", err));

app.listen(5000, () => console.log("Server running on port 5000"));
