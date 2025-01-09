/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */

import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./NavBarComponents/Navbar";
import NavItem from "./NavBarComponents/NavItem";

import Home from "./NavMenuComponents/Home";
import AnalysisResults from "./NavMenuComponents/AnalysisResults";
import AboutUs from "./NavMenuComponents/AboutUs";
import Contact from "./NavMenuComponents/Contact";

import ModelViewer from "./ModelViewerComponents/ModelViewer";
import IfcViewer from "./ModelViewerComponents/IfcViewer";
import PointCloudViewer from "./ModelViewerComponents/PointCloudViewer";
import CityGMLViewer from "./ModelViewerComponents/CityGMLViewer";
import DropdownItem from "./NavMenuComponents/DropdownItem";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Control Panel */}
        <Navbar>
          <NavItem icon="☰">
            <ul className="dropdown">
              <DropdownItem to="/" leftIcon="⌂">
                Home
              </DropdownItem>
              <DropdownItem to="/model-viewer">Model Viewer</DropdownItem>
              <DropdownItem to="/analysis-results">
                Analysis results
              </DropdownItem>
              <DropdownItem to="/about-us" leftIcon="ℹ">
                About Us
              </DropdownItem>
              <DropdownItem to="/contact">Contact</DropdownItem>
            </ul>
          </NavItem>
        </Navbar>

        {/* Content Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/model-viewer" element={<ModelViewer />}>
            <Route path="ifc" element={<IfcViewer />} />
            <Route path="citygml" element={<CityGMLViewer />} />
            <Route path="point-cloud" element={<PointCloudViewer />} />
          </Route>
          <Route path="/analysis-results" element={<AnalysisResults />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
