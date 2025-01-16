/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */

import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavItem from "./NavBarComponents/NavItem";
import About from "./NavMenuComponents/About";
import AnalysisResults from "./NavMenuComponents/AnalysisResults";
import Onboarding from "./NavMenuComponents/Onboarding";
import Contact from "./NavMenuComponents/Contact";
import ModelViewer from "./ModelViewerComponents/ModelViewer";
import IfcViewer from "./ModelViewerComponents/IfcViewer";
import PointCloudViewer from "./ModelViewerComponents/PointCloudViewer";
import CityGMLViewer from "./ModelViewerComponents/CityGMLViewer";
import DropdownItem from "./NavMenuComponents/DropdownItem";
import hamburger from "../src/assets/images/hamburger-icon.jpg";
import about from "../src/assets/images/about.png";
import modelViewer from "../src/assets/images/model-viewer.png";
import analysis from "../src/assets/images/analysis-results.png";
import contact from "../src/assets/images/contact.png";
import onboarding from "../src/assets/images/onboarding.png";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Control Panel */}
        <NavItem icon={hamburger}>
          <DropdownItem to="/" leftIcon={about}>
            About
          </DropdownItem>
          <DropdownItem to="/model-viewer" leftIcon={modelViewer}>
            Model viewer
          </DropdownItem>
          <DropdownItem to="/analysis-results" leftIcon={analysis}>
            Analysis results
          </DropdownItem>
          <DropdownItem to="/contact" leftIcon={contact}>
            Contact
          </DropdownItem>
          <DropdownItem to="/onboarding" leftIcon={onboarding}>
            Onboarding
          </DropdownItem>
        </NavItem>

        {/* Content Routes */}
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/model-viewer" element={<ModelViewer />}>
            <Route path="ifc" element={<IfcViewer />} />
            <Route path="citygml" element={<CityGMLViewer />} />
            <Route path="point-cloud" element={<PointCloudViewer />} />
          </Route>
          <Route path="/analysis-results" element={<AnalysisResults />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
