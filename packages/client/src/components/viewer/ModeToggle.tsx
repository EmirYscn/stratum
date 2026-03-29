import type { RenderMode } from "@stratum/shared-types";

interface Props {
  modes: RenderMode[];
  current: RenderMode;
  onChange: (mode: RenderMode) => void;
}

const LABELS: Record<RenderMode, string> = {
  clay: "Clay",
  matcap: "Matcap",
  wire: "Wire",
};

function ModeToggle({ modes, current, onChange }: Props) {
  return (
    <div className="flex gap-1 bg-white/10 rounded-full p-1">
      {modes.map((mode) => (
        <button
          key={mode}
          onClick={() => onChange(mode)}
          className={`px-4 py-1 rounded-full text-sm transition-all duration-150 ${
            current === mode
              ? "bg-white text-black font-medium"
              : "text-white/60 hover:text-white"
          }`}
        >
          {LABELS[mode]}
        </button>
      ))}
    </div>
  );
}

export default ModeToggle;
