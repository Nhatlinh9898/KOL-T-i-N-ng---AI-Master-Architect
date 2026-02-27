import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Database Simulation
  const db = {
    strategies: [] as any[],
    sessions: {} as Record<string, any>,
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({
      status: "success",
      action: "none",
      data: { message: "Backend engine is running" },
      ui: { update: false }
    });
  });

  // Example CRUD for strategies
  app.get("/api/strategies", (req, res) => {
    res.json({
      status: "success",
      action: "list_strategies",
      data: db.strategies,
      ui: { update: true, elements: { type: "list", count: db.strategies.length } }
    });
  });

  app.post("/api/strategies", (req, res) => {
    const strategy = req.body;
    db.strategies.push(strategy);
    res.json({
      status: "success",
      action: "save_strategy",
      data: strategy,
      ui: { update: true, elements: { type: "toast", message: "Chiến lược đã được lưu vào hệ thống." } }
    });
  });

  // Search strategies
  app.get("/api/strategies/search", (req, res) => {
    const query = (req.query.q as string || "").toLowerCase();
    const filtered = db.strategies.filter(s => 
      s.name.toLowerCase().includes(query) || 
      s.industry.toLowerCase().includes(query) ||
      s.usp.toLowerCase().includes(query)
    );
    res.json({
      status: "success",
      action: "search_library",
      data: filtered,
      ui: { update: true, elements: { type: "search_results", count: filtered.length } }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
