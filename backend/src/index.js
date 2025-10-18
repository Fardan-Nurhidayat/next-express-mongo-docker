import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import { authenticateToken } from "./middleware/auth.js";
const app = express();
const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";
app.use(cors());
app.use(express.json());

app.get("/api", (req, res) => {
  res.json({
    message: "API Running",
  });
});

app.use("/api/notes", authenticateToken, notesRoutes);

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}/api`);
});
