/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import "./App.css";
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  GizmoHelper,
  GizmoViewcube,
  OrbitControls,
} from "@react-three/drei";
import IFCViewer from "../public/IFCViewer";
import CityGMLViewer from "../public/CityGMLViewer";
import { useControls } from "leva";

function App() {
  const mapUrl =
    "https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?";
  const [isPanningEnabled, setIsPanningEnabled] = useState(false);
  const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
  const { directionalLightIntensity } = useControls({
    directionalLightIntensity: true,
  });

  return (
    <div className="app-container">
      {/* Control Panel */}
      <div class="nav-tools">
        <button
          onClick={() => setIsPanningEnabled((prev) => !prev)}
          className={`nav-buttons ${isPanningEnabled ? "active" : ""}`}
        >
          Pan
        </button>
        <button
          onClick={() => setIsRotatingEnabled((prev) => !prev)}
          className={`nav-buttons ${isRotatingEnabled ? "active" : ""}`}
        >
          Rotate
        </button>
        <button
          onClick={() => setIsAutoRotateEnabled((prev) => !prev)}
          className={`nav-buttons ${isAutoRotateEnabled ? "active" : ""}`}
        >
          AutoRotate
        </button>
      </div>
      <Canvas camera={{ position: [1, 2, 4] }}>
        <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
          <GizmoViewcube />
        </GizmoHelper>
        <directionalLight intensity={directionalLightIntensity} />
        <ambientLight intensity={1} />
        <axesHelper args={[10]} />
        <OrbitControls
          zoomToCursor="true"
          target={[0, 0, 1]}
          enablePan={isPanningEnabled}
          panSpeed={1.5}
          enableRotate={isRotatingEnabled}
          autoRotate={isAutoRotateEnabled}
        />
        <mesh scale={0.02} position={[-1, -2, 0]}>
          <Suspense fallback={null}>
            <IFCViewer />
            {/* <CityGMLViewer url={mapUrl} /> */}
            {/* <boxGeometry /> */}
          </Suspense>
          <meshStandardMaterial color="orange" />
        </mesh>
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}

export default App;
