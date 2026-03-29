import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

const BASE_URL = "http://localhost:3000";

interface ModelProps {
  url: string;
}

function Model({ url }: ModelProps) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

interface Props {
  pieceId: string;
  modelPath: string;
}

function ExploreViewer({ pieceId, modelPath }: Props) {
  const modelUrl = `${BASE_URL}/pieces/${pieceId}/${modelPath}`;

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 45 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <Model url={modelUrl} />
          <Environment preset="studio" />
          <OrbitControls enablePan={false} minDistance={1} maxDistance={8} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default ExploreViewer;
