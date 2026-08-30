const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

app.use(express.json());
app.use(express.static(path.join(ROOT, "public")));

app.get("/api/profile", (req, res) => {
  const file = path.join(ROOT, "data", "profile.json");
  res.json(JSON.parse(fs.readFileSync(file, "utf8")));
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", portfolio: "Shivam Chandel" });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(ROOT, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Shivam Chandel portfolio running at http://localhost:${PORT}`);
});
