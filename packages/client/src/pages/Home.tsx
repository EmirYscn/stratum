import { useNavigate } from "react-router-dom";
import { usePieces } from "../hooks/usePieces";
import PieceCard from "../components/archive/PieceCard";

function Home() {
  const navigate = useNavigate();
  const { data: pieces } = usePieces();

  const featured = pieces?.filter((p) => p.featured) ?? [];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* nav */}
      <nav className="flex items-center justify-between px-6 py-6">
        <span className="text-white text-xs tracking-widest uppercase">
          Stratum
        </span>
        <button
          onClick={() => navigate("/archive")}
          className="text-white/40 text-xs tracking-widest uppercase hover:text-white transition-colors duration-150"
        >
          Archive
        </button>
      </nav>

      {/* hero */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-6 py-24">
        <h1 className="text-white text-4xl sm:text-6xl font-light tracking-tight max-w-2xl">
          Study form from every angle and every stage.
        </h1>
        <p className="text-white/40 text-sm max-w-md leading-relaxed">
          360° sculpture timelapses with precise timeline control,
          frame-by-frame analysis, and real-time 3D exploration.
        </p>
        <button
          onClick={() => navigate("/archive")}
          className="mt-4 px-6 py-2 border border-white/20 text-white text-sm rounded-full hover:bg-white hover:text-black transition-all duration-200"
        >
          Explore the Archive
        </button>
      </div>

      {/* featured pieces */}
      {featured.length > 0 && (
        <div className="px-6 pb-24">
          <p className="text-white/40 text-xs tracking-widest uppercase mb-8">
            Featured
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((piece) => (
              <PieceCard key={piece.id} piece={piece} />
            ))}
          </div>
        </div>
      )}

      {/* footer */}
      <div className="px-6 py-6 border-t border-white/10">
        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} Stratum
        </p>
      </div>
    </div>
  );
}

export default Home;
