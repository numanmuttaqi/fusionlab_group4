/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import "./App.css";
import { useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import IFCViewer from "../public/IFCViewer";
import CityGMLViewer from "../public/CityGMLViewer";

function App() {
  const mapUrl =
    "https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?";
  return (
    <Canvas>
      <ambientLight intensity={1.5} />
      <OrbitControls />
      <Suspense fallback={null}>
        {/* <IFCViewer /> */}
        <CityGMLViewer url={mapUrl} />
      </Suspense>
      <Environment preset="sunset" />
    </Canvas>
  );
}

export default App;
