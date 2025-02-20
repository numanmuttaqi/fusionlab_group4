/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { VRButton, XR, useXREvent } from "@react-three/xr"; // VR support and interactions
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { OrbitControls } from "@react-three/drei"; // Optional: OrbitControls for non-VR testing

// MovableModel to allow interaction with the model in VR
const MovableModel = ({ model }) => {
  const [isGrabbed, setIsGrabbed] = useState(false);
  const [grabbedController, setGrabbedController] = useState(null);

  // Handle controller events
  useXREvent("selectstart", (event) => {
    const controller = event.target;
    const controllerPosition = controller.position;
    const distance = controllerPosition.distanceTo(model.position);

    // Check if the controller is close enough to the model to grab it
    if (distance < 0.5) {
      setIsGrabbed(true);
      setGrabbedController(controller);
    }
  });

  useXREvent("selectend", () => {
    setIsGrabbed(false);
    setGrabbedController(null);
  });

  // Update model position while grabbed
  useEffect(() => {
    if (isGrabbed && grabbedController) {
      const updateModelPosition = () => {
        model.position.copy(grabbedController.position);
      };

      const id = setInterval(updateModelPosition, 16); // Update position every frame
      return () => clearInterval(id);
    }
  }, [isGrabbed, grabbedController, model]);

  return <primitive object={model} />;
};

const VRViewer = () => {
  const [model, setModel] = useState(null);

  useEffect(() => {
    // Load the OBJ model
    const loader = new OBJLoader();
    loader.load(
      "/public/ourModel.obj", // Path to your OBJ file (updated to match XrCubeContainer)
      (object) => {
        // On load
        object.scale.set(0.1, 0.1, 0.1); // Scale the model to fit the scene
        object.position.set(0, 0, 0); // Adjust the position if needed
        setModel(object);
        console.log("OBJ model loaded successfully:", object);
      },
      (xhr) => {
        // On progress
        console.log(`Loading progress: ${(xhr.loaded / xhr.total) * 100}%`);
      },
      (error) => {
        // On error
        console.error("Error loading OBJ model:", error);
      }
    );
  }, []);

  return (
    <>
      {/* Add the VR button to enter VR mode */}
      <VRButton />

      {/* Canvas for rendering the 3D scene */}
      <Canvas>
        {/* Wrap the content in XR context for VR */}
        <XR>
          {/* Lights for better visibility */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />

          {/* Render the OBJ model and make it movable */}
          {model && (
            <group position={[0, -1, -50]}>
              {" "}
              {/* Offset to match XrCubeContainer's positioning */}
              <MovableModel model={model} />
            </group>
          )}

          {/* Optional orbit controls for debugging (not effective in VR) */}
          <OrbitControls />
        </XR>
      </Canvas>
    </>
  );
};

export default VRViewer;
