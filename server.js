import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";



dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: [process.env.CLIENT_URL, process.env.ADMIN_CLIENT_URL],
  credentials: true
}));
app.use(morgan("dev"));
app.use(cookieParser());

// Connect DB
connectDB();

// Routes (we'll add later)
app.use("/api/auth",authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders",orderRoutes);
app.use('/api/cart', cartRoutes);
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error handling fallback
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
