const express = require("express");
const app = express();

const PORT = 8080;

app.use(express.json());

// Data dummy mahasiswa
const mahasiswa = [
  {
    nim: "240031",
    nama: "Neysha Putri Sasmaya Noviar",
    jurusan: "Informatika"
  },
  {
    nim: "240032",
    nama: "Susi Yana",
    jurusan: "Sistem Informasi"
  },
  {
    nim: "240033",
    nama: "Sisil Andayani",
    jurusan: "Data analis"
  }
];

// GET /mahasiswa
app.get("/mahasiswa", (req, res) => {
  res.json(mahasiswa);
});

// GET /mahasiswa/:nim
app.get("/mahasiswa/:nim", (req, res) => {

  const nim = req.params.nim;

  const dataMahasiswa = mahasiswa.find(
    mhs => mhs.nim === nim
  );

  if (!dataMahasiswa) {
    return res.status(404).json({
      message: "Mahasiswa tidak ditemukan"
    });
  }

  res.json(dataMahasiswa);
});

// POST /mahasiswa
app.post("/mahasiswa", (req, res) => {

  const { nama, nim } = req.body;

  res.json({
    message: `Berhasil menambahkan mahasiswa baru bernama ${nama}`
  });

});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});