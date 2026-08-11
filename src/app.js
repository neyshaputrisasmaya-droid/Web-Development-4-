const express = require("express");

const anggotaRoutes = require("./routes/anggotaRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

app.use("/api/anggota", anggotaRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;