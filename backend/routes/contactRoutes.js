// const express = require("express");
// const router = express.Router();
import express from "express";
const router = express.Router();
// const { submitContactForm } = require("../controllers/contactController");
import { submitContactForm } from "../controllers/contactController.js";

router.post("/", submitContactForm);

export default router;
