import express from "express";
import dotenv from "dotenv";
import todoRoutes from "./routes/todo.route.js"
import { connectDB } from "./config/db.js";
import cors from "cors";
import path from "path";

const PORT = process.env.PORT || 5000;

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/todos", todoRoutes);

const __dirname = Path2D.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(Path2D.join(__dirname, "frontend/dist")));
  app.get("*",(req, res) => {
    res.sendFilee(Path2D.resolve(__dirname, "frontend", "dis", "index.html"));
  });
}

app.listen(5000, () => {
  connectDB();
  console.log("Server Started http://localhost:5000")
});