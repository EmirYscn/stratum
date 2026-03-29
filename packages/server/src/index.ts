import express from "express";
import cors from "cors";
import path from "path";
import piecesRouter from "./routes/pieces";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5174" }));
app.use(express.json());

// serve piece assets (images, glb files)
app.use("/pieces", express.static(path.join(__dirname, "../data/pieces")));

app.use("/api/pieces", piecesRouter);

app.listen(PORT, () => {
  console.log(`Stratum server running on port ${PORT}`);
});
