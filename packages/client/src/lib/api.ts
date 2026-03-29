import type { PieceMeta } from "@stratum/shared-types";

const BASE_URL = "http://localhost:3000/api";

export async function getAllPieces(): Promise<PieceMeta[]> {
  const res = await fetch(`${BASE_URL}/pieces`);
  if (!res.ok) throw new Error("Failed to fetch pieces");
  return res.json();
}

export async function getPiece(id: string): Promise<PieceMeta> {
  const res = await fetch(`${BASE_URL}/pieces/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch piece: ${id}`);
  return res.json();
}
