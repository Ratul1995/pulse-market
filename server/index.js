import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import stockRoutes from "./routes/stocks.js";
import newsRoutes from "./routes/news.js";
import aiRoutes from "./routes/ai.js";

dotenv.config();

const app = express();

// =======================================
// Middleware
// =======================================

const allowedOrigins = [
  "http://localhost:5173",
  "https://pulse-market-lac.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (Postman, curl, etc.)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// =======================================
// Routes
// =======================================

app.use("/api/stocks", stockRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/ai", aiRoutes);

// =======================================
// Home Route
// =======================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Pulse Market API Running",
  });
});

// =======================================
// 404 Route
// =======================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route Not Found",
  });
});

// =======================================
// Error Handler
// =======================================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    error: err.message,
  });
});

// =======================================
// Server
// =======================================

const PORT = process.env.PORT || 8787;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);

  console.log(
    "Polygon:",
    process.env.POLYGON_API_KEY ? "Loaded ✅" : "Missing ❌"
  );

  console.log(
    "OpenRouter:",
    process.env.OPENROUTER_API_KEY ? "Loaded ✅" : "Missing ❌"
  );
});