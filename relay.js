import express from "express";
import Gun from "gun";

const app = express();

// Allow CORS for all requests
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// Simple health check
app.get("/", (req, res) => {
  res.send("✅ Gun Relay Peer is running!");
});

// Start HTTP server (Render injects PORT)
const port = process.env.PORT || 8765;
const server = app.listen(port, () => {
  console.log(`🚀 Gun relay peer running on port ${port}`);
});

// Attach Gun to server at /gun
Gun({ web: server });
