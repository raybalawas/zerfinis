// const Admin = require("../models/Admin");
import Admin from "../models/Admin.js";
// const jwt = require("jsonwebtoken");
import jwt from "jsonwebtoken";
// const bcrypt = require("bcryptjs");
import bcrypt from "bcryptjs";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (admin && (await bcrypt.compare(password, admin.password))) {
      res.json({
        _id: admin._id,
        email: admin.email,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// Register admin manually once
const registerAdmin = async (req, res) => {
  const { email, password } = req.body;
  const exists = await Admin.findOne({ email });
  if (exists) return res.status(400).json({ message: "Admin already exists" });

  const hashedPwd = await bcrypt.hash(password, 10);
  const admin = new Admin({ email, password: hashedPwd });
  await admin.save();

  res.status(201).json({ message: "Admin registered" });
};

// ✅ Protected route controller
const getProtectedData = async (req, res) => {
  res.status(200).json({
    message: "Welcome to the protected admin route!",
    admin: req.admin,
  });
};

export { adminLogin, registerAdmin, getProtectedData };
