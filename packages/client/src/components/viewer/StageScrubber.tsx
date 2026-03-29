import type { PieceMeta } from "@stratum/shared-types";

interface Props {
  piece: PieceMeta;
  currentStage: number;
  onChange: (stage: number) => void;
}

function StageScrubber({ piece, currentStage, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2 w-full px-6">
      {/* track */}
      <div className="relative flex items-center w-full h-1 bg-white/20 rounded-full">
        {/* progress fill */}
        <div
          className="absolute h-full bg-white rounded-full transition-all duration-150"
          style={{
            width: `${(currentStage / (piece.stages.length - 1)) * 100}%`,
          }}
        />
        {/* stage dots */}
        {piece.stages.map((stage, i) => (
          <button
            key={i}
            onClick={() => onChange(i)}
            className="absolute w-3 h-3 rounded-full border-2 border-white transition-all duration-150"
            style={{
              left: `${(i / (piece.stages.length - 1)) * 100}%`,
              transform: "translateX(-50%)",
              backgroundColor: i <= currentStage ? "white" : "transparent",
            }}
            title={stage.label}
          />
        ))}
      </div>

      {/* stage label */}
      <p className="text-white/60 text-sm text-center">
        {piece.stages[currentStage].label}
      </p>
    </div>
  );
}

export default StageScrubber;
