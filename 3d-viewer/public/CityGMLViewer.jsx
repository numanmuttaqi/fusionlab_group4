/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
// import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
// import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function CityGMLViewer({ url }) {
  // const gltf = useLoader(GLTFLoader, "/path-to-converted-model.gltf");

  return (
    <Html transform>
      <iframe
        src={url}
        style={{
          width: "780px",
          height: "300px",
          border: "none",
          fontSize: 15,
        }}
      />
    </Html>
    // <Canvas camera={{ position: [10, 10, 10] }}>
    //   <ambientLight intensity={0.5} />
    //   <primitive object={gltf.scene} />
    //   <OrbitControls />
    // </Canvas>
  );
}

export default CityGMLViewer;
