// /* eslint-disable react/no-children-prop */
// /* eslint-disable react/prop-types */
// /* eslint-disable react/no-unknown-property */
// /* eslint-disable no-unused-vars */
// import "./App.css";
// import { Suspense, useState } from "react";
// import { Canvas } from "@react-three/fiber";
// import {
//   Environment,
//   GizmoHelper,
//   GizmoViewcube,
//   OrbitControls,
// } from "@react-three/drei";
// import IFCViewer from "../public/IFCViewer";
// import CityGMLViewer from "../public/CityGMLViewer";
// import PointCloudViewer from "../public/CityGMLViewer";
// import { useControls } from "leva";
// import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";


// function Navbar(props) {
//   return (
//     <nav className="navbar">
//       <ul className="navbar-nav">{props.children}</ul>
//     </nav>
//   );
// }

// function NavItem(props) {
//   const [open, setOpen] = useState(false);

//   return (
//     <li className="nav-item">
//       <a href="#" className="icon-button" onClick={() => setOpen(!open)}>
//         {props.icon}
//       </a>

//       {open && props.children}
//     </li>
//   );
// }

// function DropdownItem(props) {
//   return (
//     <li className="dropdownItem">
//       <a href="#" className="menu-item">
//         <span className="icon-button" style={{ color: "white" }}>
//           {props.leftIcon}
//         </span>
//         {props.children}
//       </a>
//     </li>
//   );
// }

// function App() {
//   const url =
//     "https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?t=3DCityDB-Web-Map-Client&s=false&ts=0&la=40.698004&lo=-74.009229&h=1230.897&hd=13.1&p=-26.33&r=0&l_0=u%3Dhttps%253A%252F%252Fwww.3dcitydb.net%252F3dcitydb%252Ffileadmin%252Fpublic%252F3dwebclientprojects%252FNYC-Model-20170501%252FBuilding_gltf%252FBuilding_gltf_collada_MasterJSON.json%26n%3DBuildings%26ld%3DCOLLADA%252FKML%252FglTF%26lp%3Dfalse%26lc%3Dtrue%26gv%3D1.0%26a%3Dtrue%26tdu%3Dhttps%253A%252F%252Fdocs.google.com%252Fspreadsheets%252Fd%252F1DbkMUSYW_YlE48MUxH5fak56uaCL8QXNrBgEr0gfuCY%26ds%3DGoogleSheets%26tt%3DHorizontal%26gc%3D%26il%3D125%26al%3D1.7976931348623157e%252B308%26ac%3D200%26av%3D200%26msse%3D16&sw=";

//   const [isPanningEnabled, setIsPanningEnabled] = useState(false);
//   const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
//   const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
//   const { directionalLightIntensity } = useControls({
//     directionalLightIntensity: true,
//   });



//   const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu



//   return (
//     <div className="app-container">
//       {/* Control Panel */}
//       <Navbar>
//         <NavItem icon="☰">
//           <ul className="dropdown">
//             <DropdownItem leftIcon="⌂">Home</DropdownItem>
//             <DropdownItem>Model viewer</DropdownItem>
//             <DropdownItem leftIcon="ℹ">About us</DropdownItem>
//             <DropdownItem>Contact</DropdownItem>
//           </ul>
//         </NavItem>
//       </Navbar>

//       {/* Toggle Menu (For Navigation) */}
//       <div
//         className={`toggle-menu ${menuOpen ? "open" : ""}`}
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         {/* Toggle Button
//         <button className="toggle-button">≡</button> */}

//         {/* Menu Options */}
//         <div className={`menu-options ${menuOpen ? "show" : ""}`}>
//           <button className="menu-option">Model Viewer</button>
//           <button className="menu-option">CityGML</button>
//           <button className="menu-option">Point Cloud</button>
//         </div>
//       </div>

//       {/* Nav-tools for IFC model (only exist when IFC model is shown) */}
//       {/* <div className="nav-tools">
//       <button
//         onClick={() => setIsPanningEnabled((prev) => !prev)}
//         className={`nav-buttons ${isPanningEnabled ? "active" : ""}`}
//       >
//         Pan
//       </button>
//       <button
//         onClick={() => setIsRotatingEnabled((prev) => !prev)}
//         className={`nav-buttons ${isRotatingEnabled ? "active" : ""}`}
//       >
//         Rotate
//       </button>
//       <button
//         onClick={() => setIsAutoRotateEnabled((prev) => !prev)}
//         className={`nav-buttons ${isAutoRotateEnabled ? "active" : ""}`}
//       >
//         AutoRotate
//       </button>
//     </div> */}

//       {/* For the IFC model */}
//       <Canvas camera={{ position: [1, 2, 4] }}>
//         <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
//           <GizmoViewcube />
//         </GizmoHelper>
//         <directionalLight intensity={directionalLightIntensity} />
//         <ambientLight intensity={1} />
//         <axesHelper args={[10]} />
//         <OrbitControls
//           zoomToCursor="true"
//           target={[0, 0, 1]}
//           enablePan={isPanningEnabled}
//           panSpeed={1.5}
//           enableRotate={isRotatingEnabled}
//           autoRotate={isAutoRotateEnabled}
//         />
//         <mesh scale={0.02} position={[-1, -2, 0]}>
//           <Suspense fallback={null}>
//             <IFCViewer />
//           </Suspense>
//           <meshStandardMaterial color="orange" />
//         </mesh>

//         <Environment preset="sunset" />
//       </Canvas>

//       {/* For the city model */}
//       {/* <iframe src={url} width="100%" height="100%" /> */}
//     </div>
//   );
// }

// export default App;


import "./App.css";
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  GizmoHelper,
  GizmoViewcube,
  OrbitControls,
} from "@react-three/drei";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import IFCViewer from "../public/IFCViewer";
import CityGMLViewer from "../public/CityGMLViewer";  
import PointCloudViewer from "../public/PointCloudViewer";
import { useControls } from "leva";

// New Page Components (can be expanded later)
function Home() {
  return <div>Home Page</div>;
}

function ModelViewer() {
  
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

      {/* Canvas for the IFC model */}
      <div style={{ height: "100vh" }}>
        <Canvas camera={{ position: [1, 2, 4] }}>
          <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
    <       group position={[0, 80, 0]}> {/* Adjusted position */}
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
    </div>
  );
}

function AboutUs() {
  return <div>You are on the About Us page!</div>;
}

function Contact() {
  return <div>You are on the Contact page!</div>;
}

function Navbar(props) {
  return (
    <nav className="navbar">
      <ul className="navbar-nav">{props.children}</ul>
    </nav>
  );
}

function NavItem(props) {
  const [open, setOpen] = useState(false);

  return (
    <li className="nav-item">
      <a href="#" className="icon-button" onClick={() => setOpen(!open)}>
        {props.icon}
      </a>

      {open && props.children}
    </li>
  );
}

function DropdownItem(props) {
  return (
    <li className="dropdownItem">
      {/* Using Link component here for navigation */}
      <Link to={props.to} className="menu-item">
        <span className="icon-button" style={{ color: "white" }}>
          {props.leftIcon}
        </span>
        {props.children}
      </Link>
    </li>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false); // State for toggling the menu

  return (
    <Router>
      <div className="app-container">
        {/* Control Panel */}
        <Navbar>
          <NavItem icon="☰">
            <ul className="dropdown">
              <DropdownItem to="/" leftIcon="⌂">Home</DropdownItem>
              <DropdownItem to="/model-viewer">Model Viewer</DropdownItem>
              <DropdownItem to="/about-us" leftIcon="ℹ">About Us</DropdownItem>
              <DropdownItem to="/contact">Contact</DropdownItem>
            </ul>
          </NavItem>
        </Navbar>

        {/* Toggle Menu (For Navigation) */}
        <div
          className={`toggle-menu ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Menu Options */}
          <div className={`menu-options ${menuOpen ? "show" : ""}`}>
            <Link to="/model-viewer">
              <button className="menu-option">Model Viewer</button>
            </Link>
            <Link to="/citygml">
              <button className="menu-option">CityGML</button>
            </Link>
            <Link to="/point-cloud">
              <button className="menu-option">Point Cloud</button>
            </Link>
          </div>
        </div>

        {/* Content Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/model-viewer" element={<ModelViewer />} />
          <Route path="/citygml" element={
            <div style={{ height: "100vh" }}>
              {/* Use iframe to display CityGML */}
              <iframe 
                src="https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?t=3DCityDB-Web-Map-Client&s=false&ts=0&la=40.698004&lo=-74.009229&h=1230.897&hd=13.1&p=-26.33&r=0&l_0=u%3Dhttps%253A%252F%252Fwww.3dcitydb.net%252F3dcitydb%252Ffileadmin%252Fpublic%252F3dwebclientprojects%252FNYC-Model-20170501%252FBuilding_gltf%252FBuilding_gltf_collada_MasterJSON.json%26n%3DBuildings%26ld%3DCOLLADA%252FKML%252FglTF%26lp%3Dfalse%26lc%3Dtrue%26gv%3D1.0%26a%3Dtrue%26tdu%3Dhttps%253A%252F%252Fdocs.google.com%252Fspreadsheets%252Fd%252F1DbkMUSYW_YlE48MUxH5fak56uaCL8QXNrBgEr0gfuCY%26ds%3DGoogleSheets%26tt%3DHorizontal%26gc%3D%26il%3D125%26al%3D1.7976931348623157e%252B308%26ac%3D200%26av%3D200%26msse%3D16&sw=" 
                width="100%" 
                height="100%" 
                style={{ border: "none" }} 
                title="CityGML Model"
              />
            </div>
          } />
          <Route path="/point-cloud" element={<PointCloudViewer />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;