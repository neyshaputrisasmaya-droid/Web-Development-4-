const { db } = require("../config/db");
const { mahasiswa } = require("../models/schema");
const { eq } = require("drizzle-orm");

// GET /mahasiswa
const getMahasiswa = async (req, res) => {
  const data = await db.select().from(mahasiswa);

  res.json(data);
};

// GET /mahasiswa/:nim
const getMahasiswaByNim = async (req, res) => {
  const { nim } = req.params;

  const data = await db
    .select()
    .from(mahasiswa)
    .where(eq(mahasiswa.nim, nim));

  if (data.length === 0) {
    return res.status(404).json({
      message: "Mahasiswa tidak ditemukan",
    });
  }

  res.json(data[0]);
};

// POST /mahasiswa
const createMahasiswa = async (req, res) => {
  const { nama, nim, jurusan, umur } = req.body;

  if (!nama || nama.trim().length < 3) {
    return res.status(400).json({
      message: "Nama minimal 3 karakter",
    });
  }

  if (!nim || !/^\d+$/.test(nim)) {
    return res.status(400).json({
      message: "NIM harus berupa angka",
    });
  }

  if (umur === undefined || isNaN(umur) || Number(umur) < 15) {
    return res.status(400).json({
      message: "Umur minimal 15 tahun",
    });
  }

  await db.insert(mahasiswa).values({
    nama,
    nim,
    jurusan,
    umur,
  });

  res.status(201).json({
    message: "Mahasiswa berhasil ditambahkan",
  });
};

// PUT /mahasiswa/:nim
const updateMahasiswa = async (req, res) => {
    const { nim } = req.params;
    const { nama, jurusan, umur } = req.body;
  
    if (!nama || nama.trim().length < 3) {
      return res.status(400).json({
        message: "Nama minimal 3 karakter",
      });
    }
  
    if (umur === undefined || isNaN(umur) || Number(umur) < 15) {
      return res.status(400).json({
        message: "Umur minimal 15 tahun",
      });
    }
  
    const existingData = await db
      .select()
      .from(mahasiswa)
      .where(eq(mahasiswa.nim, nim));
  
    if (existingData.length === 0) {
      return res.status(404).json({
        message: "Mahasiswa tidak ditemukan",
      });
    }
  
    await db
      .update(mahasiswa)
      .set({
        nama,
        jurusan,
        umur,
      })
      .where(eq(mahasiswa.nim, nim));
  
    res.json({
      message: "Mahasiswa berhasil diubah",
    });
  };

// DELETE /mahasiswa/:nim
const deleteMahasiswa = async (req, res) => {
    const { nim } = req.params;
  
    const existingData = await db
      .select()
      .from(mahasiswa)
      .where(eq(mahasiswa.nim, nim));
  
    if (existingData.length === 0) {
      return res.status(404).json({
        message: "Mahasiswa tidak ditemukan",
      });
    }
  
    await db
      .delete(mahasiswa)
      .where(eq(mahasiswa.nim, nim));
  
    res.json({
      message: "Mahasiswa berhasil dihapus",
    });
  };

module.exports = {
    getMahasiswa,
    getMahasiswaByNim,
    createMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
};