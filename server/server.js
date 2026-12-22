const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

const connectDB = require("./src/config/db");
const profileRoutes = require("./src/routes/profileRoutes");
const { notFound, errorHandler } = require("./src/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Hide that this is an Express server.
app.disable("x-powered-by");

// Behind a host like Render, trust the first proxy so req.ip is the real visitor.
app.set("trust proxy", 1);

const requestCounts = new Map();

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
});

// Only your own website may call this API from a browser.
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000" }));

// Read JSON bodies, but refuse huge ones.
app.use(express.json({ limit: "100kb" }));

// Rate limit: 300 requests per IP every 15 minutes.
app.use("/api", (req, res, next) => {
  // Public card reads come from our own website, so never limit them.
  const isPublicRead =
    req.method === "GET" && /^\/profiles\/[^/]+(\/vcard)?$/.test(req.path);
  if (isPublicRead) return next();

  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const limit = 300;
  const key = req.ip;
  const entry = requestCounts.get(key);

  // Clean old entries so the Map can't grow forever.
  if (requestCounts.size > 10000) {
    for (const [ip, value] of requestCounts) {
      if (now - value.startedAt >= windowMs) {
        requestCounts.delete(ip);
      }
    }
  }

  if (!entry || now - entry.startedAt >= windowMs) {
    requestCounts.set(key, { startedAt: now, count: 1 });
    return next();
  }

  entry.count += 1;
  if (entry.count > limit) {
    return res.status(429).json({ message: "Too many requests" });
  }

  return next();
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/profiles", profileRoutes);

// These two must stay last.
app.use(notFound);
app.use(errorHandler);

// Connect to the database first, then start listening.
connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`API running on http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("Could not start server:", err.message);
    process.exit(1);
  });
