// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// const authRoutes = require("./routes/authRoutes");
import authRoutes from "./routes/authRoutes.js";
// const courseRoutes = require("./routes/courseRoutes"); ← comment this
// const contactRoutes = require("./routes/contactRoutes");
// const enquiryRoutes = require("./routes/enquiryRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const adminServices = require("./routes/adminServices");
import contactRoutes from "./routes/contactRoutes.js";
// import enquiryRoutes from "./routes/enquiryRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import adminServices from "./routes/adminServices.js";
// const paymentRoutes = require("./routes/paymentRoutes");
// const { notFound, errorHandler } = require("./middleware/errorMiddleware");
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
// const { protectAdmin } = require("./middleware/authMiddleware");
import { protectAdmin } from "./middleware/authMiddleware.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
// app.use("/api/courses", courseRoutes); ← comment this
app.use("/api/contact", contactRoutes);
// app.use("/api/enquiry", enquiryRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/admin/services", adminServices);

// app.use("/api/admin/payment", paymentRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
