import { Outlet, Link } from "react-router-dom";
import { useState } from "react";

function ModelViewer() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu
  return (
    <div>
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
    </div>
  );
}

export default ModelViewer;
