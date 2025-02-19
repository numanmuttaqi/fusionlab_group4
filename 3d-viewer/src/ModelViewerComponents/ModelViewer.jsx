/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
import { Outlet, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import InfoPoint from "./InfoPoints";
import Footer from "../NavMenuComponents/Footer";
import LLM from "./LLM";
import ourModel from "../assets/images/static-model.png";

function ModelViewer() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
  const location = useLocation();
  const showCanvas = location.pathname === "/model-viewer"; // Show canvas on `/model-viewer`

  return (
    <>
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
              alt="Model"
              style={{
                width: "700px",
                height: "auto",
              }}
            ></img>
          </div>
        )}

        <LLM />

        {/* Menu for selecting different model types */}
        <div
          className={`toggle-menu ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Menu Options */}
          <div className={`menu-options ${menuOpen ? "show" : ""}`}>
            <Link to="ifc">
              <button className="menu-option menu-option-ifc">IFC</button>
            </Link>
            <Link to="citygml">
              <button className="menu-option menu-option-citygml">
                City Model
              </button>
            </Link>
            <Link to="point-cloud">
              <button className="menu-option menu-option-point-cloud">
                Point Cloud
              </button>
            </Link>
          </div>
        </div>

        <Outlet />

        <Footer />
      </div>
    </>
  );
}

export default ModelViewer;
