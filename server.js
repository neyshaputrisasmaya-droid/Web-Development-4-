const express = require("express");
const app = express();

const { db } = require("./db");
const { mahasiswa } = require("./db/schema");
const { eq } = require("drizzle-orm");

const PORT = 8080;

app.use(express.json());

// GET /mahasiswa
app.get("/mahasiswa", async (req, res) => {
  const data = await db.select().from(mahasiswa);

  res.json(data);
});

// GET /mahasiswa/:nim
app.get("/mahasiswa/:nim", async (req, res) => {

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

});

// POST /mahasiswa
app.post("/mahasiswa", async (req, res) => {

  const { nama, nim, jurusan, umur } = req.body;

  if (!nama || nama.trim().length < 3) {
    return res.status(400).json({
      message: "Nama minimal 3 karakter"
    });
  }

  if (!nim || !/^\d+$/.test(nim)) {
    return res.status(400).json({
      message: "NIM harus berupa angka"
    });
  }

  if (umur === undefined || isNaN(umur) || Number(umur) < 15) {
    return res.status(400).json({
      message: "Umur minimal 15 tahun"
    });
  }

  await db.insert(mahasiswa).values({
    nama,
    nim,
    jurusan,
    umur
  });

  res.status(201).json({
    message: "Mahasiswa berhasil ditambahkan"
  });

});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});