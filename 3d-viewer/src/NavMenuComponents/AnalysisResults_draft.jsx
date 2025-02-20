import Footer from "./Footer";
import React, { useState } from "react";
import Mapbox from "./Mapboxduplicate"; //draft
import {
  TiChevronLeftOutline,
  TiChevronRightOutline,
} from "https://cdn.skypack.dev/react-icons@4.12.0/ti";
import "../App.css";

import path from "../assets/images/AA_Path.jpeg";
import traffic from "../assets/images/AA_traffic.jpeg";

import s1 from "../assets/images/AA_s1.jpeg";
import s2 from "../assets/images/AA_s2.jpeg";
import s3 from "../assets/images/AA_s3.jpeg";
import s4 from "../assets/images/AA_s4.jpeg";
import s5 from "../assets/images/AA_s5.jpeg";

import w1 from "../assets/images/AA_w1.jpeg";
import w2 from "../assets/images/AA_w2.jpeg";

import v1 from "../assets/images/AA_v1.jpeg";
import v2 from "../assets/images/AA_v2.jpeg";
import v3 from "../assets/images/AA_v3.jpeg";

import n1 from "../assets/images/AA_n1.jpeg";

import dd1 from "../assets/images/DesignDec1.png";
import dd2 from "../assets/images/DesignDec2.png";
import dd3 from "../assets/images/DesignDec3.png";

// IMAGES 
const analysisSiteImage = [
  {
    title: "Path Analysis",
    images: [path, traffic], // Ensure this is an array
    description:
      "Path analysis helps to understand movement patterns, identifying key circulation routes, entry points, and areas of high pedestrian or vehicular flow. By analyzing these paths, we can optimize connectivity, enhance accessibility, and ensure a logical spatial arrangement within the design.",
  },
  {
    title: "Noise Analysis",
    images: [n1], // Ensure this is an array
    description:
      "Noise analysis helps identify sources of sound pollution and their impact on the site, guiding design strategies for noise mitigation. This ensures a comfortable environment by optimizing building placement, landscape buffers, and zoning strategies.",
  },
  {
    title: "Shadow Analysis",
    images: [s1, s2, s3, s4, s5], // Ensure this is an array
    description:
      "Shadow analysis and sunpath analysis help to understand how sunlight interacts with the site throughout the day and across seasons. This informs key design decisions, such as optimizing building orientation, placement of open spaces, and integrating shading strategies to enhance comfort and energy efficiency. From this analysis, we can maximize natural light while minimizing overheating and shadowing impacts on surrounding within our design.",
  },
  {
    title: "Wind Analysis",
    images: [w1, w2], // Ensure this is an array
    description:
      "Wind analysis helps us assess airflow patterns to reduce heat buildup and enhance outdoor comfort. This insight guides the placement of buildings, open spaces, and windbreaks to create a balanced microclimate within the master plan.",
  },
  {
    title: "Visibility Analysis",
    images: [v1, v2, v3], // Ensure this is an array
    description:
      "Visibility analysis helps determine key sightlines, ensuring important landmarks, public spaces, and focal points are strategically positioned. This enhances wayfinding, spatial hierarchy, and overall user experience while designing the masterplan and the towers.",
  },
  {
    title: "Design Decision",
    images: [dd1, dd2, dd3], // Ensure this is an array
    description:
      "We initiated the design process by making informed decisions derived from our findings. This approach aims to create a design that is both culturally and environmentally responsive to the neighborhood.",
  },
];

// CAROUSEL COMPONENT
const PopupCarousel = ({ images }) => {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) return <p>No images available</p>;

  return (
    <div className="popup-carousel">
      {active > 0 && (
        <button className="nav left" onClick={() => setActive(active - 1)}>
          <TiChevronLeftOutline />
        </button>
      )}
      <img
        src={images[active]}
        alt={`Analysis Image ${active + 1}`}
        className="popup-card-image"
      />
      {active < images.length - 1 && (
        <button className="nav right" onClick={() => setActive(active + 1)}>
          <TiChevronRightOutline />
        </button>
      )}
    </div>
  );
};

// POP-UP CARD COMPONENT
const AnalysisPopup = ({ isOpen, data, onClose }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <PopupCarousel images={data.images} /> {/* Use the unique carousel */}
        <h2>{data.title}</h2>
        <p>{data.description}</p>
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

// MAIN COMPONENT (FIXED `analysisSiteData`)
const AnalysisResults = () => {
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);

  return (
    <main className="analysis-results">
      {/* Mapbox */}
      <section className="map-section">
        {/* <h1>Analysis Result</h1> */}
        <Mapbox />
      </section>

      {/* Buttons for Analysis (FIXED VARIABLE NAME) */}
      <div className="analysis-buttons">
        {analysisSiteImage.map((analysis, index) => (
          <button
            key={index}
            className="menu-option"
            onClick={() => setSelectedAnalysis(analysis)}
          >
            {analysis.title}
          </button>
        ))}
      </div>

      {/* Pop-up for Selected Analysis with Carousel */}
      <AnalysisPopup
        isOpen={!!selectedAnalysis}
        data={selectedAnalysis}
        onClose={() => setSelectedAnalysis(null)}
      />

      <Footer />
    </main>
  );
};

export default AnalysisResults;
