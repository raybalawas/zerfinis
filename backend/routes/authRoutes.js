// const express = require("express");
import express from "express";
// const { adminLogin, getProtectedData } = require("../controllers/adminController");
import {
  adminLogin,
  getProtectedData,
} from "../controllers/adminController.js";
// const { protectAdmin } = require("../middleware/authMiddleware");
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/protected", protectAdmin, getProtectedData);

export default router;
