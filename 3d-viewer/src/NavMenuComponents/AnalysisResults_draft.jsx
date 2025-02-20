import Footer from "./Footer";
import React, {useState} from 'react';
import Mapbox from "./Mapboxduplicate"; //draft
import {TiChevronLeftOutline, TiChevronRightOutline} from 'https://cdn.skypack.dev/react-icons@4.12.0/ti';
import '../App.css'; 

import path from "../assets/images/AA_Path.jpeg";
import traffic from "../assets/images/AA_Traffic.jpeg";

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
    description: "Paketposthalle is highlighted as the main attraction through strategic axes, connecting the public garden and retail areas to enhance accessibility.",
  },
  {
    title: "Shadow Analysis",
    images: [s1, s2, s3, s4, s5], // Ensure this is an array
    description: "The design preserves the unique curved roof structure of the Paketposthalle, reflected in the tower's double-skin façade and building shape to ensure architectural coherence.",
  },
  {
    title: "Wind Analysis",
    images: [w1, w2], // Ensure this is an array
    description: "Inspired by community input, the modular stacking design symbolizes unity and flexibility, aligning with collective urban aspirations.",
  },
  {
    title: "Visibility Analysis",
    images: [v1,v2,v3], // Ensure this is an array
    description: "Sustainability is a core principle of the design, incorporating green spaces, solar panels, etc. These elements aim to create an eco-friendly environment.",
  },
  {
    title: "Noise Analysis",
    images: [n1], // Ensure this is an array
    description: "Sustainability is a core principle of the design, incorporating green spaces, solar panels, etc. These elements aim to create an eco-friendly environment.",
  },
  {
    title: "Design Decision",
    images: [dd1, dd2, dd3], // Ensure this is an array
    description: "We initiated the design process by making informed decisions derived from our findings. This approach aims to create a design that is both culturally and environmentally responsive to the neighborhood.",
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
        <button className="close-button" onClick={onClose}>Close</button>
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
          <button key={index} className="menu-option" onClick={() => setSelectedAnalysis(analysis)}>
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