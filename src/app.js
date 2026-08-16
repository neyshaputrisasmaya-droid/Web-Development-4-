const express = require("express");
const cors = require("cors");

const anggotaRoutes = require("./routes/anggotaRoutes");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middlewares/errorMiddleware");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/anggota", anggotaRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

module.exports = app;