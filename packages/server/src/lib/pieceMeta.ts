import fs from "fs/promises";
import path from "path";
import { PieceMeta } from "@stratum/shared-types";

const PIECES_DIR = path.join(__dirname, "../../data/pieces");

export async function loadAllPieces(): Promise<PieceMeta[]> {
  const dirs = await fs.readdir(PIECES_DIR);
  const manifests = await Promise.all(dirs.map((dir) => loadPiece(dir)));
  return manifests.filter(Boolean) as PieceMeta[];
}

export async function loadPiece(id: string): Promise<PieceMeta | null> {
  try {
    const manifestPath = path.join(PIECES_DIR, id, "pieceMeta.json");
    const raw = await fs.readFile(manifestPath, "utf-8");
    return JSON.parse(raw) as PieceMeta;
  } catch {
    return null;
  }
}
