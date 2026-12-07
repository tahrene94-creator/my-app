import express from "express";
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);
const production = process.argv.includes("--production") || process.env.NODE_ENV === "production";

const programs = [
  {
    id: "clinical-ai",
    title: "Clinical AI, without the hype",
    category: "AI foundations",
    level: "All levels",
    duration: "6 lessons · 2h 40m",
    description:
      "Build a grounded understanding of clinical AI, learn where it helps, and know what to question.",
    modules: ["Understand the systems", "Apply AI to real work", "Govern and lead adoption"],
    color: "mint",
    mark: "AI",
    learners: "2.4k",
  },
  {
    id: "medical-coding",
    title: "Medical coding essentials",
    category: "Clinical practice",
    level: "Early career",
    duration: "8 lessons · 3h 15m",
    description:
      "Strengthen clinical documentation and coding confidence with short, case-led learning.",
    modules: ["Read the clinical story", "Code with confidence", "Check the details"],
    color: "lavender",
    mark: "MD",
    learners: "1.8k",
  },
  {
    id: "digital-health",
    title: "Designing better digital care",
    category: "Digital health",
    level: "Intermediate",
    duration: "5 lessons · 1h 55m",
    description:
      "Explore practical ways to make digital health tools safer, clearer, and more useful.",
    modules: ["Map the care journey", "Design for real people", "Measure what matters"],
    color: "peach",
    mark: "DX",
    learners: "940",
  },
];

const consultations = [];

app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", mode: "demo" });
});

app.get("/api/programs", (_request, response) => {
  response.json({ programs, source: "sample-data" });
});

app.post("/api/consultations", (request, response) => {
  const { name, email, organization, program, message = "" } = request.body ?? {};
  const fields = [name, email, organization, program];

  if (
    typeof message !== "string" ||
    fields.some((value) => typeof value !== "string" || value.trim().length === 0) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    [name, email, organization, program, message].some(
      (value) => typeof value === "string" && value.length > 2000,
    )
  ) {
    return response.status(400).json({
      error: "Please provide a name, valid email, organization, and program of interest.",
    });
  }

  const consultation = {
    id: randomUUID(),
    name: name.trim(),
    email: email.trim(),
    organization: organization.trim(),
    program: program.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };
  consultations.push(consultation);

  return response.status(201).json({
    accepted: true,
    id: consultation.id,
    message: "Thanks — your demo enquiry has been received.",
    storage: "in-memory",
  });
});

if (production) {
  const dist = path.join(root, "dist");
  if (!existsSync(path.join(dist, "index.html"))) {
    throw new Error("Production build not found. Run `npm run build` before `npm start`.");
  }
  app.use(express.static(dist));
  app.use((request, response, next) => {
    if (request.method !== "GET") return next();
    return response.sendFile(path.join(dist, "index.html"));
  });
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true }, appType: "spa" });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`BioCoder MD is running at http://localhost:${port}`);
});
