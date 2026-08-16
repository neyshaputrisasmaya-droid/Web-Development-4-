Pertemuan 4 API

REST API menggunakan Express.js, PostgreSQL, Drizzle ORM, JWT Authentication, dan Docker Compose.

Cara Menjalankan Aplikasi
1. Install Dependency
npm install
2. Jalankan Docker Compose
docker compose up --build

Backend berjalan pada:

http://localhost:3000

PostgreSQL berjalan di dalam Docker Compose.

3. Database

Jika database perlu disinkronkan dengan schema Drizzle, jalankan:

docker exec -it pertemuan4_app_container npx drizzle-kit push
API Endpoint
Authentication

Register

POST /api/auth/register

Login

POST /api/auth/login
Mahasiswa

Get Semua Mahasiswa

GET /api/anggota/mahasiswa

Get Mahasiswa Berdasarkan NIM

GET /api/anggota/mahasiswa/:nim

Tambah Mahasiswa

POST /api/anggota/mahasiswa

Edit Mahasiswa

PUT /api/anggota/mahasiswa/:nim

Hapus Mahasiswa

DELETE /api/anggota/mahasiswa/:nim

Endpoint POST, PUT, dan DELETE mahasiswa menggunakan JWT Bearer Token.

Pengujian API

Pengujian dilakukan menggunakan Postman.

Collection Postman tersedia di:

postman/Pertemuan 4 API.postman_collection.json

Collection berisi pengujian:

Register
Login
Get Mahasiswa
Post Mahasiswa
Put Mahasiswa
Delete Mahasiswa
CORS dan Error Handling

API menggunakan middleware CORS agar dapat diakses oleh aplikasi dari origin yang berbeda.

API juga menggunakan Global Error Handler Middleware untuk menangani error aplikasi secara terpusat.

Docker

Untuk menjalankan aplikasi:

docker compose up --build

Untuk menghentikan container:

docker compose down