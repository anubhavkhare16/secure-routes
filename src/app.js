const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/auth.routes");
const protectedRoutes = require("./routes/protected.routes");

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);

module.exports = app;
