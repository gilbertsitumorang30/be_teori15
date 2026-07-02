import express from "express";
import allRoutes from "./routes/api.js";
import cors from "cors";

const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", allRoutes);

app.listen(PORT, () => {
  console.log("Server berjalan di port 3000");
});
