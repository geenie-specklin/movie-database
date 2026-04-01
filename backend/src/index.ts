import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import apiRoutes from "./routes/api.js";

const app = new Hono();

app.use("*", logger());
app.use("*", cors({ origin: "*" }));

// Health check
app.get("/", (c) => c.json({ status: "ok", service: "Filmdatenbank API" }));

// Mount API routes
app.route("/", apiRoutes);

const port = parseInt(process.env.PORT || "8000");

console.log(`🎬 Filmdatenbank API läuft auf http://localhost:${port}`);

serve({ fetch: app.fetch, port });
