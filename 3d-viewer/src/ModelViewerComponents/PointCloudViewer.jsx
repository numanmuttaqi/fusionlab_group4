// import { useRef, useEffect } from "react";
// import * as THREE from "three";
// import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

// const PointCloudViewer = () => {
//   const sceneRef = useRef(null);

//   useEffect(() => {
//     // Set up scene, camera, and renderer
//     const scene = new THREE.Scene();

//     // Adjust the FOV and camera position to get a wider view
//     const camera = new THREE.PerspectiveCamera(
//       75, // Field of view (increase for a wider view)
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.z = 30; // Increase the z position for more distance from the object

//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     sceneRef.current.appendChild(renderer.domElement);

//     // Add orbit controls for user interaction with the scene
//     const controls = new OrbitControls(camera, renderer.domElement);

//     // Load the OBJ file
//     const loader = new OBJLoader();
//     loader.load(
//       "/PF.obj", // Path to the OBJ file in the public directory
//       (object) => {
//         scene.add(object);
//         object.position.set(0, 0, 0); // Position the object at the center
//         object.scale.set(0.1, 0.1, 0.1); // Scale the object down if it's too large

//         // Optional: Center the object (useful for very large models)
//         const box = new THREE.Box3().setFromObject(object);
//         const center = new THREE.Vector3();
//         box.getCenter(center);
//         object.position.sub(center);

//         console.log("OBJ file loaded successfully", object);
//       },
//       (xhr) => {
//         console.log((xhr.loaded / xhr.total) * 100 + "% loaded");
//       },
//       (error) => {
//         console.error("An error happened while loading the object", error);
//       }
//     );

//     // Lighting
//     const ambientLight = new THREE.AmbientLight(0x404040, 1); // Mild ambient light
//     scene.add(ambientLight);

//     const directionalLight = new THREE.DirectionalLight(0xffffff, 2); // Bright directional light
//     directionalLight.position.set(1, 1, 1).normalize();
//     scene.add(directionalLight);

//     // Camera position
//     controls.update();

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);

//       // Update controls for smooth camera interaction
//       controls.update();

//       // Render the scene
//       renderer.render(scene, camera);
//     };

//     animate();

//     // Handle window resizing
//     const onWindowResize = () => {
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(window.innerWidth, window.innerHeight);
//     };
//     window.addEventListener("resize", onWindowResize);

//     // Cleanup on component unmount
//     return () => {
//       window.removeEventListener("resize", onWindowResize);
//       if (sceneRef.current) {
//         sceneRef.current.removeChild(renderer.domElement);
//       }
//     };
//   }, []);

//   return <div ref={sceneRef} style={{ width: "100vw", height: "100vh" }}></div>;
// };

// export default PointCloudViewer;

import { useRef, useEffect } from "react";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const PointCloudViewer = () => {
  const sceneRef = useRef(null);

  useEffect(() => {
    // Set up scene, camera, and renderer
    const scene = new THREE.Scene();

    // Adjust the FOV and camera position to get a wider view
    const camera = new THREE.PerspectiveCamera(
      75, // Field of view (increase for a wider view)
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30; // Camera position is set far enough to see the entire model

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    sceneRef.current.appendChild(renderer.domElement);

    // Add orbit controls for user interaction with the scene
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Smooth camera movements
    controls.dampingFactor = 0.25; // Controls the "smoothness" of the camera movement
    controls.screenSpacePanning = false; // Prevents panning in screen space (keeps the model centered)

    // Load the OBJ file
    const loader = new OBJLoader();
    loader.load(
      "/PF.obj", // Path to the OBJ file in the public directory
      (object) => {
        scene.add(object); // Add the object to the scene
        object.position.set(0, 0, 0); // Position the object at the center
        object.scale.set(0.1, 0.1, 0.1); // Scale the object down if it's too large

        // Optional: Center the object (useful for very large models)
        const box = new THREE.Box3().setFromObject(object);
        const center = new THREE.Vector3();
        box.getCenter(center);
        object.position.sub(center);

        console.log("OBJ file loaded successfully", object);
      },
      (xhr) => {
        console.log((xhr.loaded / xhr.total) * 100 + "% loaded");
      },
      (error) => {
        console.error("An error happened while loading the object", error);
      }
    );

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 1); // Mild ambient light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2); // Bright directional light
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Update the controls for smooth camera interaction
      controls.update(); // This line updates the camera position based on user input

      // Render the scene
      renderer.render(scene, camera);
    };

    animate();

    // Handle window resizing
    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onWindowResize);

    // Cleanup on component unmount
    return () => {
      window.removeEventListener("resize", onWindowResize);
      if (sceneRef.current) {
        sceneRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={sceneRef} style={{ width: "100vw", height: "100vh" }}></div>;
};

export default PointCloudViewer;
