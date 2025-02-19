import Footer from "./Footer";
import { useState } from "react";
import "../App.css";
import Moataz from "../assets/images/Moataz.png";
import Gloria from "../assets/images/Gloria.png";
import Chloe from "../assets/images/Chloe.png";
import Abhi from "../assets/images/Abhi.png";
import Man from "../assets/images/Man.png";

function Contact() {
  const developers = [
    {
      name: "Moataz",
      role: "Structural Engineer",
      img: Moataz,
    },
    {
      name: "Gloria",
      role: "Civil Engineer",
      img: Gloria,
    },
    {
      name: "Chloe",
      role: "Structural Engineer",
      img: Chloe,
    },
    {
      name: "Abhishek",
      role: "Architect",
      img: Abhi,
    },
    {
      name: "Numan",
      role: "Architect",
      img: Man,
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    suggestion: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your suggestion has been received.`);
    // Reset form
    setFormData({ name: "", email: "", suggestion: "" });
  };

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
            <form onSubmit={handleSubmit} className="form-container">
              <div className="form-left">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-right">
                <textarea
                  name="suggestion"
                  placeholder="Your Suggestion"
                  value={formData.suggestion}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
