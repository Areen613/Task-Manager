import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";
import { TaskDB } from "./db.js";

const app = express();
const db = new TaskDB();


app.use(cors());
app.use(express.json());


app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "task-manager-api", time: new Date().toISOString() });
});


app.get("/api/tasks", (req, res) => {
  res.json(db.all());
});


app.post("/api/tasks", (req, res) => {
  const { title } = req.body ?? {};
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "'title' is required" });
  }
  const now = new Date().toISOString();
  const task = { id: nanoid(8), title: title.trim(), done: false, createdAt: now, updatedAt: now };
  db.create(task);
  res.status(201).json(task);
});


app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, done } = req.body ?? {};
  const patch = {};
  if (typeof title === "string") patch.title = title.trim();
  if (typeof done === "boolean") patch.done = done;
  const updated = db.update(id, patch);
  if (!updated) return res.status(404).json({ error: "Task not found" });
  res.json(updated);
});


app.delete("/api/tasks/:id", (req, res) => {
  const ok = db.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: "Task not found" });
  res.status(204).end();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
