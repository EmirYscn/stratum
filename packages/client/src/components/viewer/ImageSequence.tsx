import { useEffect, useRef, useState } from "react";
import { useDrag } from "@use-gesture/react";
import type { PieceMeta, RenderMode } from "@stratum/shared-types";

interface Props {
  piece: PieceMeta;
  currentStage: number;
  currentMode: RenderMode;
}

const BASE_URL = "http://localhost:3000";

function getImageUrl(
  pieceId: string,
  stage: number,
  mode: RenderMode,
  angle: number,
) {
  const paddedAngle = angle.toString().padStart(3, "0");
  return `${BASE_URL}/pieces/${pieceId}/frames/stage_${stage}/${mode}/angle_${paddedAngle}.webp`;
}

function ImageSequence({ piece, currentStage, currentMode }: Props) {
  const [angle, setAngle] = useState(0);
  const dragDelta = useRef(0);

  const bind = useDrag(({ delta: [dx], active }) => {
    if (!active) {
      dragDelta.current = 0;
      return;
    }

    dragDelta.current += dx;

    if (Math.abs(dragDelta.current) > 6) {
      const steps = Math.floor(dragDelta.current / 6);
      setAngle((prev) => (prev - steps + piece.angleCount) % piece.angleCount);
      dragDelta.current = dragDelta.current % 6;
    }
  });

  // preload neighboring angles
  useEffect(() => {
    const preload = (a: number) => {
      const img = new Image();
      img.src = getImageUrl(piece.id, currentStage, currentMode, a);
    };

    for (let i = 1; i <= 5; i++) {
      preload((angle + i) % piece.angleCount);
      preload((angle - i + piece.angleCount) % piece.angleCount);
    }
  }, [angle, currentStage, currentMode, piece]);

  return (
    <div
      {...bind()}
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: "none" }}
    >
      <img
        src={getImageUrl(piece.id, currentStage, currentMode, angle)}
        className="w-full h-full object-contain"
        draggable={false}
      />
    </div>
  );
}

export default ImageSequence;
