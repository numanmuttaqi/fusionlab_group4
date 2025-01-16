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
    directionalLightIntensity: true,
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
            </Suspense>
            <meshStandardMaterial color="orange" />
          </mesh>
          <Environment preset="sunset" />
        </Canvas>
      </div>

      <Forum />
    </div>
  );
}

export default IfcViewer;
