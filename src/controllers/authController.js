const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { db } = require("../config/db");
const { users } = require("../models/schema");
const { eq } = require("drizzle-orm");

const register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
      return res.status(400).json({
        message: "Nama, email, dan password wajib diisi",
      });
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return res.status(400).json({
        message: "Email sudah terdaftar",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      nama,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Registrasi berhasil",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};

const login = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      if (!email || !password) {
        return res.status(400).json({
          message: "Email dan password wajib diisi",
        });
      }
  
      const result = await db
        .select()
        .from(users)
        .where(eq(users.email, email));
  
      if (result.length === 0) {
        return res.status(401).json({
          message: "Email atau password salah",
        });
      }
  
      const user = result[0];
  
      const passwordMatch = await bcrypt.compare(password, user.password);
  
      if (!passwordMatch) {
        return res.status(401).json({
          message: "Email atau password salah",
        });
      }
  
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );
  
      res.json({
        message: "Login berhasil",
        token,
      });
    } catch (error) {
      console.error(error);
  
      res.status(500).json({
        message: "Terjadi kesalahan pada server",
      });
    }
  };

module.exports = {
  register,
  login,
};