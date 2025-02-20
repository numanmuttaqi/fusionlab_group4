/* eslint-disable react/no-unescaped-entities */
import Footer from "./Footer";
import ourModel from "../assets/images/static-model2.png";
import axis from "../assets/images/1_Axis.png";
import paketposthalle from "../assets/images/2_Paketposthalle.png";
import lego from "../assets/images/3_Lego.png";
import green from "../assets/images/4_Green.png";
import highrise from "../assets/images/high_rise_in_munich.png";
import oldPaketposthalle2 from "../assets/images/old_paketposthalle_2.png";
import itbepicture from "../assets/images/itbe.png";
import history from "../assets/images/history.jpg";
import high_rise from "../assets/images/high_rise.jpg";
import section from "../assets/images/Sectionwh.png";

import render1 from "../assets/images/render1.jpg";
import render2 from "../assets/images/render2.jpg";
import render3 from "../assets/images/render3.jpg";
import render4 from "../assets/images/render4.jpg";
import render5 from "../assets/images/render5.jpg";
import render6 from "../assets/images/render6.jpg";
import render7 from "../assets/images/render7.jpg";
import render8 from "../assets/images/render8.jpg";

// image carousel
import React, { useState } from "react";
import {
  TiChevronLeftOutline,
  TiChevronRightOutline,
} from "https://cdn.skypack.dev/react-icons@4.12.0/ti";

const heroImages = [
  {src: render4, alt: "render4"},
  {src: render6, alt: "render6"},
  {src: render7, alt: "render7"},
  {src: render8, alt: "render8"},
  {src: render1, alt: "render1"},
  {src: render2, alt: "render2"},
  {src: render3, alt: "render3"},
  {src: render5, alt: "render5"},
  {src: ourModel, alt: "Our Model"},
  {src: section, alt: "Section"},
]

const popupContent = {
  "History of Paketposthalle": {
    title: "The History of Paketposthalle",
    image: oldPaketposthalle2, // Tambahkan key "image" untuk memudahkan render
    content: `
      <p style="text-align: center; font-style: italic;">
        “(Paketposthalle) is maintained as a cultural and historical monument. It is a significant architectural landmark in Munich.”
      </p>
      <p style="text-align: justify;">
        <i> Paketposthalle</i> is situated within Munich’s growth corridor between the major stations Hauptbahnhof and Pasing. 
        It is a significant architectural landmark, constructed between 1965 and 1969. Initially a logistics hub for rail-bound postal operations. 
        Its shift to trucks led to the repurposing of the site. Today, the Paketposthalle is a part of the larger “Central Railway Lands” project. 
        This project is a significant urban redevelopment initiative aimed at transforming former railway areas between the main railway station (Hbf) 
        and Pasing into vibrant, mixed-use neighborhoods.
      </p>
    `,
  },
  "Munich Highrise": {
    title: "Munich and Highrise",
    image: highrise,
    content: `
      <p style="text-align: justify;">
        Munich, known for its historic skyline and landmarks like the <i>Frauenkirche</i>, has long upheld a 100-meter height limit. 
        Recent housing pressures, however, have led to selective relaxation of these restrictions, sparking debate. Critics argue 
        high-rises could overshadow historic landmarks and disrupt the city’s traditional aesthetic. Proponents highlight the benefits 
        of densification, including combating urban sprawl, preserving green spaces, and aligning with Germany’s sustainability goals.
      </p>
    `,
  },
  "Design Evolution": {
    title: "Design Evolution",
    content: `
    <p style="text-align: justify;">
    The citizens of Munich came together to collectively help build in the site of <i> Paketposthalle</i>. This design celebrates the power of collaboration and teamwork. 
    This design beautifully emphasizes the spirit of unity, cooperation, and the
    creation of something remarkable through collective effort.
    </p>`,
    carousel: true,
    carouselItems: [
      {
        src: axis,
        title: "Axis",
        description:
          "Strategic axes connecting the public garden and retail areas to enhance accessibility.",
      },
      {
        src: paketposthalle,
        title: "Paketposthalle",
        description:
          "The design preserves the unique curved roof structure, ensuring architectural coherence.",
      },
      {
        src: lego,
        title: "Lego",
        description:
          "The modular stacking design symbolizes unity and flexibility, aligning with urban aspirations.",
      },
      {
        src: green,
        title: "Green",
        description:
          "Sustainability is a core principle, incorporating green spaces and solar panels for an eco-friendly environment.",
      },
    ],
  },
  "Fusion Lab": {
    title: "What is Fusion Lab?",
    image: itbepicture,
    content: `
      <p style="text-align: justify;">
        Fusion Lab is a practical workspace where various disciplines come together to tackle real-world problems in construction 
        engineering. It focuses on areas like digital innovation, transformation, and utilizing information systems and databases. 
        The lab combines different areas of expertise to develop solutions using advanced tools and methods, helping participants 
        gain hands-on experience in solving complex challenges in the construction informatics world.
      </p>
    `,
  },
};

const bentoButtons = [
  { title: "History of Paketposthalle", image: history },
  { title: "Munich Highrise", image: high_rise },
  { title: "Design Evolution", image: ourModel },
  { title: "Fusion Lab", image: itbepicture },
];

// Hero images carousel
const HeroCarousel = ({ images }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="hero-carousel">
      {active > 0 && (
        <button className="nav left" onClick={() => setActive((i) => i - 1)}>
          <TiChevronLeftOutline />
        </button>
      )}
      <div className="hero-carousel-content">
        <img
          src={images[active].src}
          alt={images[active].alt}
          className="hero-carousel-image"
        />
      </div>
      {active < images.length - 1 && (
        <button className="nav right" onClick={() => setActive((i) => i + 1)}>
          <TiChevronRightOutline />
        </button>
      )}
    </div>
  );
};

// Popup Component
const Popup = ({
  isOpen,
  onClose,
  title,
  content,
  image,
  carousel,
  carouselItems,
}) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="about-popup-card">
        {image && (
          <img
            src={image}
            alt={title}
            style={{ width: "100%", maxHeight: "300px", objectFit: "cover" }}
          />
        )}

        {/* title */}
        <h2 style={{ textAlign: "center", marginTop: "15px" }}>{title}</h2>

        {/* description */}
        <div dangerouslySetInnerHTML={{ __html: content }} />

        {/* Carousel */}
        {carousel && <PopupCarousel items={carouselItems} />}

        {/* close button */}
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

// Card Component
const Card = ({ title, content, image }) => (
  <div className="card">
    <img
      src={image}
      alt={title}
      className="card-image"
      style={{ width: "400px" }}
    />
    <h2>{title}</h2>
    <p>{content}</p>
  </div>
);

// Carousel Component
const Carousel = ({ children }) => {
  const [active, setActive] = useState(0);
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
            opacity: Math.abs(active - i) >= 3 ? "0" : "1",
            display: Math.abs(active - i) > 3 ? "none" : "block",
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

const scrollToSection = (index) => {
  const sections = document.querySelectorAll("section");
  if (sections[index]) {
    sections[index].scrollIntoView({ behavior: "smooth" });
  }
};

const PopupCarousel = ({ items }) => {
  const [active, setActive] = useState(0);

  if (!items || items.length === 0) return <p>No images available</p>;

  return (
    <div className="popup-carousel">
      {active > 0 && (
        <button className="nav left" onClick={() => setActive(active - 1)}>
          <TiChevronLeftOutline />
        </button>
      )}
      <div className="popup-carousel-content">
        <img
          src={items[active].src}
          alt={items[active].title}
          className="popup-card-image"
        />
        <h3 style={{ textAlign: "center", marginTop: "10px" }}>
          {items[active].title}
        </h3>
        <p style={{ textAlign: "justify" }}>{items[active].description}</p>
      </div>
      {active < items.length - 1 && (
        <button className="nav right" onClick={() => setActive(active + 1)}>
          <TiChevronRightOutline />
        </button>
      )}
    </div>
  );
};

const About = () => {
  const [popup, setPopup] = useState({
    isOpen: false,
    title: "",
    content: "",
    image: "",
    carousel: false,
    carouselItems: [],
  });

  const openPopup = (key) => {
    setPopup({
      isOpen: true,
      title: popupContent[key].title,
      content: popupContent[key].content,
      image: popupContent[key].image,
      carousel: popupContent[key].carousel || false,
      carouselItems: popupContent[key].carouselItems || [],
    });
  };

  const closePopup = () => {
    setPopup({
      isOpen: false,
      title: "",
      content: "",
      image: "",
      carousel: false,
      carouselItems: [],
    });
  };

  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                PostBloc <i>Verde</i>
              </h1>
            </div>
            <div className="hero-image-container">
              <HeroCarousel images={heroImages} />
            </div>
            <div className="hero-mission">
              <h1>Our mission</h1>
              <p style={{ textAlign: "justify" }}>
                To transform <i> Paketposthalle</i> into a sustainable,
                community-driven, and innovative mixed-use space. By integrating
                cutting-edge technology and urban design principles, the project
                prioritizes ecological building practices, accessible public
                spaces, and smart mobility solutions. Through a dedicated web
                app, citizens are empowered to actively shape the development
                process, ensuring the project reflects collective aspirations
                while setting a benchmark for sustainable urban planning in
                Munich.
              </p>
            </div>
          </div>
        </section>

        {/* Hero Bento Section */}
        <section className="hero-bento">
          <div className="bento-grid">
            {bentoButtons.map((button, index) => (
              <button
                key={index}
                className="bento-box"
                style={{
                  backgroundImage: `url(${button.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                onClick={() => openPopup(button.title)} // Pastikan sesuai dengan popupContent key
              >
                <span>{button.title}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Pop-up Component */}
        <Popup
          isOpen={popup.isOpen}
          onClose={closePopup}
          title={popup.title}
          content={popup.content}
          image={popup.image}
          carousel={popup.carousel}
          carouselItems={popup.carouselItems}
        />

        <Footer />
      </main>
    </>
  );
};

export default About;
