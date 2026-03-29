import { useNavigate } from "react-router-dom";
import type { PieceMeta } from "@stratum/shared-types";

const BASE_URL = "http://localhost:3000";

interface Props {
  piece: PieceMeta;
}

function PieceCard({ piece }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/viewer/${piece.id}`)}
      className="group cursor-pointer flex flex-col gap-3"
    >
      {/* thumbnail */}
      <div className="relative aspect-square overflow-hidden rounded-sm bg-white/5">
        <img
          src={`${BASE_URL}/pieces/${piece.id}/${piece.thumbnail}`}
          alt={piece.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {piece.featured && (
          <div className="absolute top-3 left-3 px-2 py-0.5 bg-white text-black text-xs rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* info */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h2 className="text-white text-sm font-medium">{piece.title}</h2>
          <span className="text-white/40 text-xs">{piece.duration}h</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/40 text-xs">{piece.category}</span>
          <span className="text-white/20 text-xs">·</span>
          <span className="text-white/40 text-xs">
            {piece.stages.length} stages
          </span>
          <span className="text-white/20 text-xs">·</span>
          <span className="text-white/40 text-xs">{piece.difficulty}</span>
        </div>
        <div className="flex gap-1 flex-wrap mt-1">
          {piece.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-white/5 text-white/40 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PieceCard;
