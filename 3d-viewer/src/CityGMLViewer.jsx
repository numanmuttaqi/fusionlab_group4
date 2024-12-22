/* eslint-disable react/no-unknown-property */
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useLoader } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function CityGMLViewer() {
  const gltf = useLoader(GLTFLoader, "/path-to-converted-model.gltf");

  return (
    <Canvas camera={{ position: [10, 10, 10] }}>
      <ambientLight intensity={0.5} />
      <primitive object={gltf.scene} />
      <OrbitControls />
    </Canvas>
  );
}

export default CityGMLViewer;
