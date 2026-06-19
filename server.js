const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const helmet = require("helmet");
require("dotenv").config();

const apiLimiter = require("./middleware/rateLimiter");
const errorHandler = require("./middleware/errorHandler");
const authRoutes = require("./routes/auth.routes");
const profileRoutes = require("./routes/profile.routes");
const gradesRoutes = require("./routes/grades.routes");
const feedbackRoutes = require("./routes/feedback.routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api", apiLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/grades", gradesRoutes);
app.use("/api/feedback", feedbackRoutes);

const users = [];
const students = [];

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

app.get("/", (req, res) => {
  res.json({ message: "Student Portal Backend Running" });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  users.push({ id: Date.now(), name, email, password: hash });
  res.json({ message: "Registered" });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: "User not found" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
});

app.get("/api/students", auth, (req, res) => {
  res.json(students);
});

app.post("/api/students", auth, (req, res) => {
  const student = { id: Date.now(), ...req.body };
  students.push(student);
  res.json(student);
});

app.put("/api/students/:id", auth, (req, res) => {
  const idx = students.findIndex(s => s.id == req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Not found" });
  students[idx] = { ...students[idx], ...req.body };
  res.json(students[idx]);
});

app.delete("/api/students/:id", auth, (req, res) => {
  const idx = students.findIndex(s => s.id == req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Not found" });
  students.splice(idx, 1);
  res.json({ message: "Deleted" });
});

app.use(errorHandler);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running");
});
