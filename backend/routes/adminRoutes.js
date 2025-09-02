// const express = require("express");
// const {
//   adminLogin,
//   registerAdmin,
//   getProtectedData
// } = require("../controllers/adminController");
// const { protectAdmin } = require("../middleware/authMiddleware");
import express from "express";
import {
  adminLogin,
  registerAdmin,
  getProtectedData,
} from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/login", adminLogin);
router.post("/register", registerAdmin); // Optional: One-time admin registration
router.get("/protected", protectAdmin, getProtectedData);

export default router;
