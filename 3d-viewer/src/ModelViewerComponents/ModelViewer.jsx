/* eslint-disable react/no-unknown-property */
import { Outlet, Link, useLocation } from "react-router-dom";
import { useState, Suspense } from "react";
import StaticModel from "../../public/StaticModel";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import InfoPoint from "./InfoPoints";
import Footer from "../NavMenuComponents/Footer";

function ModelViewer() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
  const location = useLocation();

  const showCanvas = location.pathname === "/model-viewer";

  return (
    <div className="modelViewer">
      {showCanvas && (
        <div className="staticModelContainer" style={{ height: "100vh" }}>
          <InfoPoint />
          <Canvas>
            <directionalLight intensity={1.5} position={[5, 10, 7]} />
            <ambientLight intensity={0.8} />
            <Suspense fallback={<div>Loading Model...</div>}>
              <mesh
                scale={0.03}
                position={[-2.5, -2, -4]}
                rotation={[Math.PI / 30, Math.PI * 1.8, -0.1]}
              >
                <StaticModel customColor="lightblue" />
                <meshStandardMaterial color="blue" />
              </mesh>
            </Suspense>
            <Environment preset="city" />
          </Canvas>
        </div>
      )}
      <div
        className={`toggle-menu ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {/* Menu Options  */}
        <div className={`menu-options ${menuOpen ? "show" : ""}`}>
          <Link to="ifc">
            <button className="menu-option">Paketposthalle</button>
          </Link>
          <Link to="citygml">
            <button className="menu-option">City model</button>
          </Link>
          <Link to="point-cloud">
            <button className="menu-option">Point cloud</button>
          </Link>
        </div>
      </div>
      <Outlet /> {/* Child routes (Profile or Settings) will render here */}
      <Footer />
    </div>
  );
}

export default ModelViewer;
