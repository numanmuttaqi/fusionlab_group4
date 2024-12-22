/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import "./App.css";
import IFCViewer from "./IFCViewer";
import { useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import Paketposthalle from "../public/Paketposthalle";

function App() {
  return (
    <Canvas>
      <ambientLight intensity={1.5} />
      <OrbitControls />
      <Suspense fallback={null}>
        <Paketposthalle />
      </Suspense>
      <Environment preset="sunset" />
    </Canvas>
  );
}

export default App;
