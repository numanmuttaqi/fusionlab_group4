import Footer from "./Footer";
import React, {useState} from 'react';
import Mapbox from "./Mapbox"; 
import {TiChevronLeftOutline, TiChevronRightOutline} from 'https://cdn.skypack.dev/react-icons@4.12.0/ti';
import '../App.css'; 

import shadow from "../assets/images/1_Axis.png";
import sunPath from "../assets/images/1_Axis.png";
import visibility from "../assets/images/1_Axis.png";
import noise from "../assets/images/1_Axis.png";

// IMAGES
const analysisSiteImage = [
  {
    src: shadow,
    title: "Shadow Analysis",
    description: 
    "Paketposthalle is highlighted as the main attraction through strategic axes, connecting the public garden and retail areas to enhance accessibility.",
  },
  {
    src: sunPath,
    title: "Sunpath Analysis",
    description: 
    " The design preserves the unique curved roof structure of the Paketposthalle, reflected in the tower's double-skin façade and building shape to ensure architectural coherence.",
  },
  {
    src: visibility,
    title: "Visibility Analysis",
    description: 
    "Inspired by community input, the modular stacking design symbolizes unity and flexibility, aligning with collective urban aspirations.",
  },
  {
    src: noise,
    title: "Noise Analysis",
    description: 
    "Sustainability is a core principle of the design, incorporating green spaces, solar panels, etc. These elements aim to create an eco-friendly environment.",
  },
]

// CAROUSEL
// cards component
const Card = ({ title, content, image}) => (
  <div className="card">
    <img src={image} alt={title} className="card-image" style={{width: "400px"}}/>
    <h2>{title}</h2>
    <p>{content}</p>
    </div>
);
// Carousel component
const Carousel = ({children}) => {
  const [active, setActive] = useState(2);
  const count = React.Children.count(children);

   return (
      <div className="carousel">
        {active > 0 && (
          <button className="nav left" onClick={() => setActive((i) => i - 1)}>
            <TiChevronLeftOutline />
          </button>
        )}
        {React.Children.map(children, (child, i) => (
          <div
            className="card-container"
            style={{
              "--active": i === active ? 1 : 0,
              "--offset": (active - i) / 3,
              "--direction": Math.sign(active - i),
              "--abs-offset": Math.abs(active - i) / 3,
              "pointer-events": active === i ? "auto" : "none",
              "opacity": Math.abs(active - i) >= 3 ? "0" : "1",
              "display": Math.abs(active - i) > 3 ? "none" : "block",
            }}
          >
            {child}
          </div>
        ))}
        {active < count - 1 && (
          <button className="nav right" onClick={() => setActive((i) => i + 1)}>
            <TiChevronRightOutline />
          </button>
        )}
      </div>
    );
  };

const AnalysisResults = () => {
  return (
    <main className='analysis-results'>
   

      {/* Mapbox */}
      <section className="map-section">
        <h1>Analysis Result</h1>
        <div className="mapbox-container">
          <Mapbox />
        </div>
      </section>

      <section className="siteanalysis-section">
            <div className="analysisSite">
              <h1>Site Analysis</h1>
              <p style={{ textAlign: "justify" }}>
                The citizens of Munich came together to collectively help build
                in the site of <i> Paketposthalle</i>.
              </p>
              
              {/* carrousel */}
              <Carousel>
                {analysisSiteImage.map((image, index) => (
                  <Card 
                  key={index} 
                  title={image.title} 
                  content={image.description} 
                  image={image.src}/>
                ))}
              </Carousel>
            </div>
        </section>

        <section className="oldanalysis-section">
            <div className="analysisSite">
              <h1>Site Analysis</h1>
              <p style={{ textAlign: "justify" }}>
                The citizens of Munich came together to collectively help build
                in the site of <i> Paketposthalle</i>.
              </p>
              
              {/* carrousel */}
              <Carousel>
                {analysisSiteImage.map((image, index) => (
                  <Card 
                  key={index} 
                  title={image.title} 
                  content={image.description} 
                  image={image.src}/>
                ))}
              </Carousel>
            </div>
        </section>

        <section className="designdecision-section">
            <div className="analysisSite">
              <h1>Site Analysis</h1>
              <p style={{ textAlign: "justify" }}>
                The citizens of Munich came together to collectively help build
                in the site of <i> Paketposthalle</i>.
              </p>
              
              {/* carrousel */}
              <Carousel>
                {analysisSiteImage.map((image, index) => (
                  <Card 
                  key={index} 
                  title={image.title} 
                  content={image.description} 
                  image={image.src}/>
                ))}
              </Carousel>
            </div>
        </section>
    
      <Footer />
    </main>
  );
};

export default AnalysisResults;