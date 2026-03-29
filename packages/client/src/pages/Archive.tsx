import { usePieces } from "../hooks/usePieces";
import PieceCard from "../components/archive/PieceCard";

function Archive() {
  const { data: pieces, isLoading, error } = usePieces();

  if (isLoading)
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <p className="text-white/40 text-sm tracking-widest uppercase">
          Loading
        </p>
      </div>
    );

  if (error)
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <p className="text-white/40 text-sm">Failed to load archive</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-black px-6 py-12">
      {/* header */}
      <div className="mb-12">
        <h1 className="text-white text-xs tracking-widest uppercase mb-2">
          Stratum
        </h1>
        <p className="text-white/40 text-sm">
          {pieces?.length ?? 0} {pieces?.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {pieces?.map((piece) => (
          <PieceCard key={piece.id} piece={piece} />
        ))}
      </div>
    </div>
  );
}

export default Archive;
