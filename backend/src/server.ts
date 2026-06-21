import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db";
import levelRoutes from "./routes/levels.route";
import subjectRoutes from "./routes/subjects.route";
import teachersRoutes from "./routes/teachers.route";
import classesRoutes from "./routes/classes.route";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Backend is running" });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend is workings",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use("/api/levels", levelRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/teachers", teachersRoutes);
app.use("/api/classes", classesRoutes);


