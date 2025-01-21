import { useControls } from "leva";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  GizmoHelper,
  GizmoViewcube,
  OrbitControls,
} from "@react-three/drei";
import { Suspense, useState } from "react";
import React from "react";
import pan from "../assets/images/pan.jpg";
import rotate from "../assets/images/rotate.jpg";
import autorotate from "../assets/images/autorotate.jpg";
import Forum from "./Forum";
import IFCModel from "../../public/IFCModel";
import { Link } from "react-router-dom";

function IfcViewer() {
  const [isPanningEnabled, setIsPanningEnabled] = useState(false);
  const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
  const { directionalLightIntensity } = useControls({
    directionalLightIntensity: {
      value: 1,
      min: 0,
      max: 4,
      step: 0.5,
      label: "Directional light",
    },
  });
  const { ambientLightIntensity } = useControls({
    ambientLightIntensity: {
      value: 0.1,
      min: 0,
      max: 1,
      step: 0.1,
      label: "Ambient light",
    },
  });
  const { modelColor } = useControls({
    modelColor: {
      value: "#362c4e",
      label: "Model color",
    },
  });

  const { environmentPreset } = useControls({
    environmentPreset: {
      value: "sunset",
      options: ["dawn", "night", "studio", "city", "forest"],
      label: "Environment",
    },
  });

  return (
    <div>
      {/* Nav-tools for the IFC model */}
      <div className="nav-tools">
        <button
          onClick={() => setIsPanningEnabled((prev) => !prev)}
          className={`nav-buttons pan-button ${
            isPanningEnabled ? "active" : ""
          }`}
        >
          <img src={pan} alt="Pan Button" />
        </button>
        <button
          onClick={() => setIsRotatingEnabled((prev) => !prev)}
          className={`nav-buttons rotate-button ${
            isRotatingEnabled ? "active" : ""
          }`}
        >
          <img src={rotate} alt="Rotate Button" />
        </button>
        <button
          onClick={() => setIsAutoRotateEnabled((prev) => !prev)}
          className={`nav-buttons autorotate-button ${
            isAutoRotateEnabled ? "active" : ""
          }`}
        >
          <img src={autorotate} alt="Auto-Rotate Button" />
        </button>
      </div>

      {/* VR Button */}
      <div className="enter-vr-button-container">
        <Link to="/model-viewer/ifc/vr">
          <button className="enter-vr-button">Enter VR</button>
        </Link>
      </div>

      {/* Canvas for the IFC model */}
      <div style={{ height: "100vh" }}>
        <Canvas camera={{ position: [1, 2, 4] }}>
          <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
            <group position={[0, 80, 0]}>
              {" "}
              {/* Adjusted position */}
              <GizmoViewcube />
            </group>
          </GizmoHelper>
          <directionalLight intensity={directionalLightIntensity} />
          <ambientLight intensity={ambientLightIntensity} />
          <OrbitControls
            zoomToCursor="true"
            target={[0, 0, 1]}
            enablePan={isPanningEnabled}
            panSpeed={1.5}
            enableRotate={isRotatingEnabled}
            autoRotate={isAutoRotateEnabled}
          />
          <mesh scale={0.03} position={[-3, -1.5, -1]}>
            <Suspense fallback={null}>
              <IFCModel />
            </Suspense>
            <meshStandardMaterial color="orange" />
          </mesh>
          <Environment preset={environmentPreset} />
        </Canvas>
      </div>

      <Forum />
    </div>
  );
}

export default IfcViewer;
