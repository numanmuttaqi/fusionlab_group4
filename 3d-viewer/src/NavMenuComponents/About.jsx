import Footer from "./Footer";
import ourModel from "../assets/images/ourModel.png";

function Home() {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="section-content">
            <img src={ourModel} style={{ width: "700px", height: "auto" }} />
            <div className="content-details">
              <h1>FUSION LAB</h1>
              <h2>Paketposthalle</h2>
              <h3>Group 4</h3>
            </div>
          </div>
        </section>
        <section className="fusion-lab-section">
          <div className="section-content">
            <div className="content-details">
              <h1>What is Fusion Lab?</h1>
              <p>Text here.</p>
            </div>
          </div>
        </section>
        <section className="paketposthalle-section">
          <div className="section-content">
            <div className="content-details">
              <h1>The history of Paketposthalle</h1>
              <p>Text here.</p>
            </div>
          </div>
        </section>
        <section className="our-mission-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Our mission</h1>
              <p>Text here.</p>
            </div>
          </div>
        </section>
        <section className="design-concept-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Design concept</h1>
              <p>Text here.</p>
            </div>
          </div>
        </section>
        <section className="highrise-news-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Munich highrise insights</h1>
              <p>Text here.</p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}

export default Home;
