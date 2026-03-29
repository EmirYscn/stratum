import { useState } from "react";
import { useParams } from "react-router-dom";
import type { RenderMode } from "@stratum/shared-types";
import { usePiece } from "../hooks/usePieces";
import ImageSequence from "../components/viewer/ImageSequence";
import StageScrubber from "../components/viewer/StageScrubber";
import ModeToggle from "../components/viewer/ModeToggle";
import ExploreViewer from "../components/viewer/ExploreViewer";

type ViewerMode = "timelapse" | "explore";

function Viewer() {
  const { id } = useParams<{ id: string }>();
  const { data: piece, isLoading, error } = usePiece(id!);

  const [currentStage, setCurrentStage] = useState(0);
  const [currentMode, setCurrentMode] = useState<RenderMode>("clay");
  const [viewerMode, setViewerMode] = useState<ViewerMode>("timelapse");

  if (isLoading)
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <p className="text-white/40 text-sm tracking-widest uppercase">
          Loading
        </p>
      </div>
    );

  if (error || !piece)
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <p className="text-white/40 text-sm">Piece not found</p>
      </div>
    );

  return (
    <div className="w-screen h-screen bg-black flex flex-col">
      {/* header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-white text-sm tracking-widest uppercase">
          {piece.title}
        </h1>
        <div className="flex items-center gap-4">
          {viewerMode === "timelapse" && (
            <ModeToggle
              modes={piece.modes}
              current={currentMode}
              onChange={setCurrentMode}
            />
          )}
          <button
            onClick={() =>
              setViewerMode((prev) =>
                prev === "timelapse" ? "explore" : "timelapse",
              )
            }
            className="px-4 py-1 rounded-full text-sm border border-white/20 text-white/60 hover:text-white hover:border-white transition-all duration-150"
          >
            {viewerMode === "timelapse" ? "Explore Final" : "← Process"}
          </button>
        </div>
      </div>

      {/* main view */}
      <div className="flex-1 overflow-hidden">
        {viewerMode === "timelapse" ? (
          <ImageSequence
            piece={piece}
            currentStage={currentStage}
            currentMode={currentMode}
          />
        ) : (
          <ExploreViewer pieceId={piece.id} modelPath={piece.model} />
        )}
      </div>

      {/* scrubber — only in timelapse mode */}
      {viewerMode === "timelapse" && (
        <div className="py-6">
          <StageScrubber
            piece={piece}
            currentStage={currentStage}
            onChange={setCurrentStage}
          />
        </div>
      )}
    </div>
  );
}

export default Viewer;
