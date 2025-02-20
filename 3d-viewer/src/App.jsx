import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Joyride from "react-joyride";
import NavItem from "./NavBarComponents/NavItem";
import About from "./NavMenuComponents/About";
import AnalysisResults from "./NavMenuComponents/AnalysisResults_draft"; //wo
import Contact from "./NavMenuComponents/Contact";
import ModelViewer from "./ModelViewerComponents/ModelViewer";
import IfcViewer from "./ModelViewerComponents/IfcViewer";
import PointCloudViewer from "./ModelViewerComponents/PointCloudViewer";
import CityGMLViewer from "./ModelViewerComponents/CityGMLViewer";
import DropdownItem from "./NavMenuComponents/DropdownItem";
import hamburger from "../src/assets/images/hamburger-icon-blue.jpg";
import about from "../src/assets/images/about.png";
import modelViewer from "../src/assets/images/model-viewer.png";
import analysis from "../src/assets/images/analysis-results.png";
import contact from "../src/assets/images/contact.png";
import VRViewer from "./ModelViewerComponents/VRViewer";

function App() {
  const [runTour, setRunTour] = useState(true); // Start the tour

  // Define the steps for the Joyride tour with updated class names
  const steps = [
    {
      target: ".nav-tools", // Select the nav tools container
      content:
        "This is your navigation menu. Click here to navigate through the app.",
      placement: "bottom",
    },
    {
      target: ".nav-tools .pan-button", // Pan button
      content: "Click here to pan the model.",
      placement: "bottom",
    },
    {
      target: ".nav-tools .rotate-button", // Rotate button
      content: "Click here to rotate the model.",
      placement: "bottom",
    },
    {
      target: ".nav-tools .autorotate-button", // Auto-rotate button
      content: "Click here to auto-rotate the model.",
      placement: "bottom",
    },
    {
      target: ".menu-option-ifc", // IFC viewer button (updated class name)
      content: "Click here to explore the IFC model.",
      placement: "bottom",
    },
    {
      target: ".menu-option-citygml", // CityGML viewer button (updated class name)
      content: "Click here to explore 3D city models.",
      placement: "bottom",
    },
    {
      target: ".menu-option-point-cloud", // Point Cloud viewer button (updated class name)
      content: "Click here to explore the point cloud data.",
      placement: "bottom",
    },
    {
      target: ".forum-button", // Forum button
      content: "Click here to visit the forum.",
      placement: "bottom",
    },
    {
      target: ".enter-vr-button", // VR button
      content: "Click here to enter VR mode.",
      placement: "bottom",
      hideBackButton: true, // Optional
      disableBeacon: true,
    },
  ];

  // This effect will start the tour when the component is loaded
  useEffect(() => {
    setTimeout(() => setRunTour(true), 500); // Adjust the start delay if necessary
  }, []);

  return (
    <Router>
      <div className="app-container">
        {/* Joyride Component */}
        <Joyride
          steps={steps} // Pass steps as defined
          continuous
          showSkipButton
          run={runTour} // Ensure the tour runs only once
          styles={{
            options: {
              arrowColor: "rgb(133, 226, 255)",
              backgroundColor: "#dadce1",
              textColor: "black",
              zIndex: 1000,
            },
            tooltip: {
              border: "4px solid rgb(133, 226, 255)",
              borderRadius: "8px",
            },
            tooltipContent: {
              fontSize: "18px",
              fontWeight: "500",
            },
            buttonSkip: {
              color: "rgb(17, 113, 142)",
              backgroundColor: "#dadce1",
              border: "none",
              fontSize: "16px",
            },
            buttonBack: {
              color: "rgb(17, 113, 142)",
              backgroundColor: "#dadce1",
              border: "none",
              marginRight: "10px",
            },
            buttonNext: {
              color: "#fff",
              backgroundColor: "rgba(114, 191, 215, 0.8)",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
            },
          }}
          callback={(data) => {
            if (data.status === "finished" || data.status === "skipped") {
              setRunTour(false); // Stop the tour once finished or skipped
            }
          }}
        />

        {/* Control Panel */}
        <NavItem icon={hamburger}>
          <DropdownItem to="/" leftIcon={about}>
            About
          </DropdownItem>
          <DropdownItem to="/model-viewer" leftIcon={modelViewer}>
            Model viewer
          </DropdownItem>
          <DropdownItem to="/analysis-results" leftIcon={analysis}>
            Analysis
          </DropdownItem>
          <DropdownItem to="/contact" leftIcon={contact}>
            Contact
          </DropdownItem>
        </NavItem>

        {/* Content Routes */}
        <Routes>
          <Route path="/" element={<About />} />

          {/* Model viewer route with nested routes */}
          <Route
            path="/model-viewer"
            element={<ModelViewer id="model-viewer" />}
          >
            <Route path="ifc" element={<IfcViewer id="ifc-viewer" />} />
            <Route
              path="citygml"
              element={<CityGMLViewer id="citygml-viewer" />}
            />
            <Route
              path="point-cloud"
              element={<PointCloudViewer id="point-cloud-viewer" />}
            />
          </Route>

          {/* Direct VR path */}
          <Route path="/model-viewer/ifc/vr" element={<VRViewer />} />

          <Route path="/analysis-results" element={<AnalysisResults />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
