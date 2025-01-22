import Footer from "./Footer";
import React from 'react';
import '../App.css';

function Contact() {
  const developers = [
    {
      name: "Moataz",
      role: "Structural Engineer",
      img: "src/assets/images/contact/Moataz.png",
    },
    {
      name: "Gloria",
      role: "Civil Engineer",
      img: "src/assets/images/contact/Gloria.png",
    },
    {
      name: "Chloe",
      role: "Structural Engineer",
      img: "src/assets/images/contact/Chloe.png",
    },
    {
      name: "Abhishek",
      role: "Architect",
      img: "src/assets/images/contact/Abhi.png",
    },
    {
      name: "Numan",
      role: "Architect",
      img: "src/assets/images/contact/Man.png",
    },
  ];


  return (
    <>
      <main className="contact-wrapper">
        <h1 className="contact-title">Contact Us</h1>

        <div className="contact-container">
        <div className="developer-container">
          {developers.map((dev, index) => (
            <div className="developer-card" key={index}>
              <img src={dev.img} alt={dev.name} className="developer-photo" />
              <h3>{dev.name}</h3>
              <p>{dev.role}</p>
            </div>
          ))}
        </div>

          <div className="card right-card">
            <h2>Any Suggestion?</h2>
            <p>Please fill out the form below to get in touch with us.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Contact;