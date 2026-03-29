import { useQuery } from "@tanstack/react-query";
import { getAllPieces, getPiece } from "../lib/api";

export function usePieces() {
  return useQuery({
    queryKey: ["pieces"],
    queryFn: getAllPieces,
  });
}

export function usePiece(id: string) {
  return useQuery({
    queryKey: ["pieces", id],
    queryFn: () => getPiece(id),
    enabled: !!id,
  });
}
