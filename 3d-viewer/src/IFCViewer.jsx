/* eslint-disable react/no-unknown-property */
import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useIfc } from "./ifc";

function IFCViewer() {
  const [IfcModel, setIfcModel] = useState(null);
  const { model, loading } = useIfc({
    path: "3d-viewer/public/ifc/models/paketposthalle.ifc",
  });

  useEffect(() => {
    setIfcModel(model);
  }, [model]);

  useEffect(() => {
    console.log(IfcModel);
  }, [IfcModel]);

  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />

      {IfcModel && !loading && (
        <primitive object={IfcModel} position={[0, -2, -10]} />
      )}
      <OrbitControls />
    </Canvas>
  );
}

export default IFCViewer;
