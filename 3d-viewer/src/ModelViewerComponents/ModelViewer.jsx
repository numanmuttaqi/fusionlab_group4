/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import InfoPoint from "./InfoPoints";
import Footer from "../NavMenuComponents/Footer";
// import IFCModel from "../../public/IFCModel";
import LLM from "./LLM";
import ourModel from "../assets/images/static-model.png";

function ModelViewer() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
  const location = useLocation();

  const showCanvas = location.pathname === "/model-viewer"; // Show canvas on `/model-viewer`

  return (
    <div className="modelViewer">
      {/* Only show the canvas if we're on the root model-viewer path */}
      {showCanvas && (
        <div
          className="staticModelContainer"
          style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <InfoPoint />
          <img
            src={ourModel}
            style={{
              width: "700px",
              height: "auto",
            }}
          ></img>
          {/* <Canvas camera={{ position: [1, 2, 4] }}>
            <directionalLight intensity={1} position={[5, 10, 7]} />
            <ambientLight intensity={0.1} />
            <Suspense fallback={<div>Loading Model...</div>}>
              <mesh scale={0.03} position={[-3, -1, -2]}>
                <IFCModel />
                <meshStandardMaterial color="blue" />
              </mesh>
            </Suspense>
            <Environment preset="city" />
          </Canvas> */}
          <LLM />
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

      <Outlet />

      <Footer />
    </div>
  );
}

export default ModelViewer;
