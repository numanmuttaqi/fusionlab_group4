/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import "./App.css";
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  GizmoHelper,
  GizmoViewcube,
  OrbitControls,
} from "@react-three/drei";
import IFCViewer from "../public/IFCViewer";
import CityGMLViewer from "../public/CityGMLViewer";
import { useControls } from "leva";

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
      <a href="#" className="menu-item">
        <span className="icon-button" style={{ color: "white" }}>
          {props.leftIcon}
        </span>
        {props.children}
      </a>
    </li>
  );
}

function App() {
  const url =
    "https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?t=3DCityDB-Web-Map-Client&s=false&ts=0&la=40.698004&lo=-74.009229&h=1230.897&hd=13.1&p=-26.33&r=0&l_0=u%3Dhttps%253A%252F%252Fwww.3dcitydb.net%252F3dcitydb%252Ffileadmin%252Fpublic%252F3dwebclientprojects%252FNYC-Model-20170501%252FBuilding_gltf%252FBuilding_gltf_collada_MasterJSON.json%26n%3DBuildings%26ld%3DCOLLADA%252FKML%252FglTF%26lp%3Dfalse%26lc%3Dtrue%26gv%3D1.0%26a%3Dtrue%26tdu%3Dhttps%253A%252F%252Fdocs.google.com%252Fspreadsheets%252Fd%252F1DbkMUSYW_YlE48MUxH5fak56uaCL8QXNrBgEr0gfuCY%26ds%3DGoogleSheets%26tt%3DHorizontal%26gc%3D%26il%3D125%26al%3D1.7976931348623157e%252B308%26ac%3D200%26av%3D200%26msse%3D16&sw=";

  const [isPanningEnabled, setIsPanningEnabled] = useState(false);
  const [isRotatingEnabled, setIsRotatingEnabled] = useState(false);
  const [isAutoRotateEnabled, setIsAutoRotateEnabled] = useState(false);
  const { directionalLightIntensity } = useControls({
    directionalLightIntensity: true,
  });

  return (
    <div className="app-container">
      {/* Control Panel */}
      <Navbar>
        <NavItem icon="☰">
          <ul className="dropdown">
            <DropdownItem leftIcon="⌂">Home</DropdownItem>
            <DropdownItem>Model viewer</DropdownItem>
            <DropdownItem leftIcon="ℹ">About us</DropdownItem>
            <DropdownItem>Contact</DropdownItem>
          </ul>
        </NavItem>
      </Navbar>

      {/* Nav-tools for IFC model (only exist when IFC model is shown) */}
      {/* <div className="nav-tools">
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
    </div> */}

      {/* For the IFC model */}
      <Canvas camera={{ position: [1, 2, 4] }}>
        <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
          <GizmoViewcube />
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

      {/* For the city model */}
      {/* <iframe src={url} width="100%" height="100%" /> */}
    </div>
  );
}

export default App;
