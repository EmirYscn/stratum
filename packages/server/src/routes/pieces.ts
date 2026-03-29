import { Router, Request, Response } from "express";
import { loadAllPieces, loadPiece } from "../lib/pieceMeta";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const pieces = await loadAllPieces();
    res.json(pieces);
  } catch (err) {
    res.status(500).json({ error: "Failed to load pieces" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const piece = await loadPiece(req.params.id as string);
    if (!piece) {
      res.status(404).json({ error: "Piece not found" });
      return;
    }
    res.json(piece);
  } catch (err) {
    res.status(500).json({ error: "Failed to load piece" });
  }
});

export default router;
