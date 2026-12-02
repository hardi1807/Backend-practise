import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import noteRoutes from "./routes/noteroutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Notes API is running");
});

// Notes routes
app.use("/api/notes", noteRoutes);

// Connect database and start server
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});