/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */

import { useControls } from "leva";
import IFCViewer from "../../public/IFCViewer";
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

function IfcViewer() {
  const [isPanningEnabled, setIsPanningEnabled] = useState(false);
  const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
  const { directionalLightIntensity } = useControls({
    directionalLightIntensity: {
      value: 4,
      min: 0,
      max: 10,
      step: 1,
      label: "Directional light",
    },
  });
  const { ambientLightIntensity } = useControls({
    ambientLightIntensity: {
      value: 4,
      min: 0,
      max: 10,
      step: 1,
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
  const { check, axesHelper } = useControls({
    check: { value: false, label: "Show axes helper" },
    axesHelper: {
      value: 3,
      min: 1,
      max: 20,
      step: 2,
      label: "Axes helper",
      render: (get) => get("check"),
    },
  });

  return (
    <div>
      {/* Nav-tools for the IFC model */}
      <div className="nav-tools">
        <button
          onClick={() => setIsPanningEnabled((prev) => !prev)}
          className={`nav-buttons ${isPanningEnabled ? "active" : ""}`}
        >
          <img src={pan} alt="Button Icon" />
        </button>
        <button
          onClick={() => setIsRotatingEnabled((prev) => !prev)}
          className={`nav-buttons ${isRotatingEnabled ? "active" : ""}`}
        >
          <img src={rotate} alt="Button Icon" />
        </button>
        <button
          onClick={() => setIsAutoRotateEnabled((prev) => !prev)}
          className={`nav-buttons ${isAutoRotateEnabled ? "active" : ""}`}
        >
          <img src={autorotate} alt="Button Icon" />
        </button>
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
          {check && <axesHelper args={[axesHelper]} />}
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
              <IFCViewer customColor={modelColor} />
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
