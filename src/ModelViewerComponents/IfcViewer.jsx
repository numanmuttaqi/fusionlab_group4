// /* eslint-disable react/no-unknown-property */
// import { useControls } from "leva";
// import { Canvas } from "@react-three/fiber";
// import { GizmoHelper, GizmoViewcube, OrbitControls } from "@react-three/drei";
// import { Suspense, useState, useEffect } from "react";
// import pan from "../assets/images/pan.jpg";
// import rotate from "../assets/images/rotate.jpg";
// import autorotate from "../assets/images/autorotate.jpg";
// import Forum from "./Forum";
// import IFCModel from "../../public/IFCModel";
// import { Link } from "react-router-dom";

// function IfcViewer() {
//   const [isPanningEnabled, setIsPanningEnabled] = useState(false);
//   const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
//   const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
//   const {
//     directionalLightIntensity,
//     ambientLightIntensity,
//     positionX,
//     positionY,
//     positionZ,
//     scaleX,
//     scaleY,
//     scaleZ,
//     backgroundColor,
//   } = useControls({
//     directionalLightIntensity: {
//       value: 1,
//       min: 0,
//       max: 4,
//       step: 0.5,
//       label: "Directional light",
//     },
//     ambientLightIntensity: {
//       value: 0.1,
//       min: 0,
//       max: 1,
//       step: 0.1,
//       label: "Ambient light",
//     },
//     positionX: { value: -3, min: -10, max: 10, step: 0.1, label: "Position X" },
//     positionY: {
//       value: -1.5,
//       min: -10,
//       max: 10,
//       step: 0.1,
//       label: "Position Y",
//     },
//     positionZ: { value: -1, min: -10, max: 10, step: 0.1, label: "Position Z" },
//     scaleX: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale X" },
//     scaleY: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale Y" },
//     scaleZ: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale Z" },
//     backgroundColor: "",
//   });
//   useEffect(() => {
//     document.querySelector("canvas").style.background = backgroundColor;
//   }, [backgroundColor]);

//   return (
//     <div>
//       {/* Nav-tools for the IFC model */}
//       <div className="nav-tools">
//         <button
//           onClick={() => setIsPanningEnabled((prev) => !prev)}
//           className={`nav-buttons pan-button ${
//             isPanningEnabled ? "active" : ""
//           }`}
//         >
//           <img src={pan} alt="Pan Button" />
//         </button>
//         <button
//           onClick={() => setIsRotatingEnabled((prev) => !prev)}
//           className={`nav-buttons rotate-button ${
//             isRotatingEnabled ? "active" : ""
//           }`}
//         >
//           <img src={rotate} alt="Rotate Button" />
//         </button>
//         <button
//           onClick={() => setIsAutoRotateEnabled((prev) => !prev)}
//           className={`nav-buttons autorotate-button ${
//             isAutoRotateEnabled ? "active" : ""
//           }`}
//         >
//           <img src={autorotate} alt="Auto-Rotate Button" />
//         </button>
//       </div>

//       {/* VR Button */}
//       <div className="enter-vr-button-container">
//         <Link to="/model-viewer/ifc/vr">
//           <button className="enter-vr-button">Enter VR</button>
//         </Link>
//       </div>

//       {/* Canvas for the IFC model */}
//       <div style={{ height: "100vh" }}>
//         <Canvas camera={{ position: [1, 2, 4] }}>
//           <GizmoHelper alignment="bottom-right" margin={[140, 50]}>
//             <group position={[0, 80, 0]}>
//               <GizmoViewcube />
//             </group>
//           </GizmoHelper>
//           <directionalLight intensity={directionalLightIntensity} />
//           <ambientLight intensity={ambientLightIntensity} />
//           <OrbitControls
//             zoomToCursor="true"
//             target={[0, 0, 1]}
//             enablePan={isPanningEnabled}
//             panSpeed={1.5}
//             enableRotate={isRotatingEnabled}
//             autoRotate={isAutoRotateEnabled}
//           />
//           {/* position={[-3, -1.5, -1]} */}
//           <mesh
//             scale={[scaleX, scaleY, scaleZ]}
//             position={[positionX, positionY, positionZ]}
//           >
//             <Suspense fallback={null}>
//               <IFCModel />
//             </Suspense>
//           </mesh>
//         </Canvas>
//       </div>

//       <Forum />
//     </div>
//   );
// }
// export default IfcViewer;

import { useControls } from "leva";
import { Canvas } from "@react-three/fiber";
import { GizmoHelper, GizmoViewcube, OrbitControls } from "@react-three/drei";
import { Suspense, useState, useEffect, useRef } from "react";
import pan from "../assets/images/pan.jpg";
import rotate from "../assets/images/rotate.jpg";
import autorotate from "../assets/images/autorotate.jpg";
import Forum from "./Forum";
import IFCModel from "../../public/IFCModel";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners"; // Import spinner from react-spinners

function IfcViewer() {
  const [isPanningEnabled, setIsPanningEnabled] = useState(false);
  const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Track loading state
  const canvasRef = useRef(null); // Create a ref for the canvas

  const {
    directionalLightIntensity,
    ambientLightIntensity,
    positionX,
    positionY,
    positionZ,
    scaleX,
    scaleY,
    scaleZ,
    backgroundColor,
  } = useControls({
    directionalLightIntensity: {
      value: 1,
      min: 0,
      max: 4,
      step: 0.5,
      label: "Directional light",
    },
    ambientLightIntensity: {
      value: 0.1,
      min: 0,
      max: 1,
      step: 0.1,
      label: "Ambient light",
    },
    positionX: { value: -3, min: -10, max: 10, step: 0.1, label: "Position X" },
    positionY: {
      value: -1.5,
      min: -10,
      max: 10,
      step: 0.1,
      label: "Position Y",
    },
    positionZ: { value: -1, min: -10, max: 10, step: 0.1, label: "Position Z" },
    scaleX: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale X" },
    scaleY: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale Y" },
    scaleZ: { value: 0.03, min: 0.01, max: 0.1, step: 0.01, label: "Scale Z" },
    backgroundColor: "",
  });

  // Effect to handle background color change once canvas is ready
  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.style.background = backgroundColor;
    }
  }, [backgroundColor]);

  // Simulate loading state for a fixed time (e.g., 2 seconds)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsLoading(false); // After 2 seconds, set loading to false
    }, 2000); // Spinner will stay visible for 2 seconds

    return () => clearTimeout(timeoutId); // Clear the timeout if the component unmounts
  }, []);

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

      {/* Loading spinner */}
      {isLoading ? (
        <div className="loading-spinner-container">
          <ClipLoader size={150} color={"#123abc"} loading={isLoading} />
        </div>
      ) : (
        <div style={{ height: "100vh" }}>
          <Canvas ref={canvasRef} camera={{ position: [1, 2, 4] }}>
            <GizmoHelper alignment="bottom-right" margin={[140, 50]}>
              <group position={[0, 80, 0]}>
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
            <mesh
              scale={[scaleX, scaleY, scaleZ]}
              position={[positionX, positionY, positionZ]}
            >
              <Suspense fallback={<div>Loading model...</div>}>
                <IFCModel /> {/* This will show once loading is done */}
              </Suspense>
            </mesh>
          </Canvas>
        </div>
      )}

      <Forum />
    </div>
  );
}

export default IfcViewer;
