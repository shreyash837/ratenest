console.log('lets start backend');

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import dotenv from 'dotenv'
import pool  from "./config/db.js";
dotenv.config()

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);


// Admin routes

import adminRoutes from "./routes/adminRoutes.js";

app.use("/api/admin", adminRoutes);


// store routes


import storeRoutes from "./routes/storeRoutes.js";

app.use("/api/stores", storeRoutes);

import ownerRoutes from "./routes/ownerRoutes.js";

app.use("/api/owner", ownerRoutes); 

// Catches any unexpected error from the routes
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Something went wrong. Please try again." });
});





app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});