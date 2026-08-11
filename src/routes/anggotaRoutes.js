const express = require("express");
const { verifyToken } = require("../middlewares/authMiddleware");

const router = express.Router();

const {
  getMahasiswa,
  getMahasiswaByNim,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} = require("../controllers/anggotaController");

// GET /mahasiswa
router.get("/mahasiswa", getMahasiswa);

// GET /mahasiswa/:nim
router.get("/mahasiswa/:nim", getMahasiswaByNim);

// POST /mahasiswa
router.post("/mahasiswa", verifyToken, createMahasiswa);

// PUT /mahasiswa/:nim
router.put("/mahasiswa/:nim", verifyToken, updateMahasiswa);

// DELETE /mahasiswa/:nim
router.delete("/mahasiswa/:nim", verifyToken, deleteMahasiswa);

module.exports = router;