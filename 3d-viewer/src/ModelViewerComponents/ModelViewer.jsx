// /* eslint-disable react/no-unknown-property */
// import { Outlet, Link, useLocation } from "react-router-dom";
// import { useState, Suspense } from "react";
// import StaticModel from "../../public/StaticModel";
// import { Canvas } from "@react-three/fiber";
// import { Environment } from "@react-three/drei";
// import InfoPoint from "./InfoPoints";
// import Footer from "../NavMenuComponents/Footer";

// function ModelViewer() {
//   const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
//   const location = useLocation();

//   const showCanvas = location.pathname === "/model-viewer";

//   return (
//     <div className="modelViewer">
//       {showCanvas && (
//         <div className="staticModelContainer" style={{ height: "100vh" }}>
//           <InfoPoint />
//           <Canvas>
//             <directionalLight intensity={1.5} position={[5, 10, 7]} />
//             <ambientLight intensity={0.8} />
//             <Suspense fallback={<div>Loading Model...</div>}>
//               <mesh
//                 scale={0.03}
//                 position={[-2.5, -2, -4]}
//                 rotation={[Math.PI / 30, Math.PI * 1.8, -0.1]}
//               >
//                 <StaticModel customColor="lightblue" />
//                 <meshStandardMaterial color="blue" />
//               </mesh>
//             </Suspense>
//             <Environment preset="city" />
//           </Canvas>
//         </div>
//       )}
//       <div
//         className={`toggle-menu ${menuOpen ? "open" : ""}`}
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         {/* Menu Options */}
//         <div className={`menu-options ${menuOpen ? "show" : ""}`}>
//           <Link to="ifc">
//             <button className="menu-option menu-option-ifc">
//               Paketposthalle
//             </button>
//           </Link>
//           <Link to="citygml">
//             <button className="menu-option menu-option-citygml">
//               City model
//             </button>
//           </Link>
//           <Link to="point-cloud">
//             <button className="menu-option menu-option-point-cloud">
//               Point cloud
//             </button>
//           </Link>
//         </div>
//       </div>
//       <Outlet /> {/* Child routes (Profile or Settings) will render here */}
//       <Footer />
//     </div>
//   );
// }

// export default ModelViewer;

import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import InfoPoint from "./InfoPoints";
import Footer from "../NavMenuComponents/Footer";
import IFCModel from "../../public/IFCModel";

function ModelViewer() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
  const location = useLocation();

  const showCanvas = location.pathname === "/model-viewer"; // Show canvas on `/model-viewer`

  return (
    <div className="modelViewer">
      {/* Only show the canvas if we're on the root model-viewer path */}
      {showCanvas && (
        <div className="staticModelContainer" style={{ height: "100vh" }}>
          <InfoPoint />
          <Canvas camera={{ position: [1, 2, 4] }}>
            <directionalLight intensity={1} position={[5, 10, 7]} />
            <ambientLight intensity={0.1} />
            <Suspense fallback={<div>Loading Model...</div>}>
              <mesh scale={0.03} position={[-3, -1, -2]}>
                <IFCModel />
                <meshStandardMaterial color="blue" />
              </mesh>
            </Suspense>
            <Environment preset="city" />
          </Canvas>
        </div>
      )}

      {/* Menu for selecting different model types */}
      <div
        className={`toggle-menu ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {/* Menu Options */}
        <div className={`menu-options ${menuOpen ? "show" : ""}`}>
          <Link to="ifc">
            <button className="menu-option menu-option-ifc">
              Paketposthalle
            </button>
          </Link>
          <Link to="citygml">
            <button className="menu-option menu-option-citygml">
              City model
            </button>
          </Link>
          <Link to="point-cloud">
            <button className="menu-option menu-option-point-cloud">
              Point cloud
            </button>
          </Link>
        </div>
      </div>

      {/* Outlet for nested routes (IfcViewer, CityGMLViewer, etc.) */}
      <Outlet />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default ModelViewer;
