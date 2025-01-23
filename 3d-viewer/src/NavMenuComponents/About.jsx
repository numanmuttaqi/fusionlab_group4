/* eslint-disable react/no-unescaped-entities */
import Footer from "./Footer";
import ourModel from "../assets/images/static-model.png";
import axis from "../assets/images/1_Axis.png";
import paketposthalle from "../assets/images/2_Paketposthalle.png";
import lego from "../assets/images/3_Lego.png";
import green from "../assets/images/4_Green.png";
import highrise from "../assets/images/high_rise_in_munich.png";
import oldPaketposthalle from "../assets/images/old_paketposthalle.png";
import oldPaketposthalle2 from "../assets/images/old_paketposthalle_2.png";

function Home() {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="section-content">
            <img src={ourModel} style={{ width: "800px", height: "auto" }} />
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
              <p style={{ textAlign: "justify" }}>
                Fusion Lab is a practical workspace where various disciplines
                come together to tackle real-world problems in construction
                engineering. It focuses on areas like digital innovation,
                transformation, and utilising information systems and databases.
                The lab combines different areas of expertise to develop
                solutions using advanced tools and methods, helping participants
                gain hands-on experience in solving complex challenges in the
                construction informatics world.
              </p>
            </div>
          </div>
        </section>
        <section className="paketposthalle-section">
          <div className="section-content">
            <div className="content-details">
              <h1>The history of Paketposthalle</h1>
              <p style={{ textAlign: "justify", fontStyle: "italic" }}>
                “(Paketposthalle) is maintained as a cultural and historical
                monument. It is a significant architectural landmark in Munich.”
                <div style={{ textAlign: "center" }}>
                  <img src={oldPaketposthalle} style={{ width: "1000px" }} />
                </div>
              </p>
              <p style={{ textAlign: "justify" }}>
                <i> Paketposthalle</i> is situated within Munich’s growth
                corridor between the major stations Hauptbahnhof and Pasing. It
                is a significant architectural landmark, constructed between
                1965 and 1969. Initially a logistics hub for rail-bound postal
                operations. Its shift to trucks led to the repurposing of the
                site. Today, the Packetposthalle is a part of the larger
                “Central Railway Lands” project. This project is a significant
                urban redevelopment initiative aimed at transforming former
                railway areas between the main railway station (Hbf) and Pasing
                into vibrant, mixed-use neighborhoods.
              </p>
              <div style={{ textAlign: "center" }}>
                <img src={oldPaketposthalle2} style={{ width: "1020px" }} />
              </div>
              <p style={{ textAlign: "justify" }}>
                Today, the <i> Paketposthalle</i> is a part of the larger
                “Central Railway Lands” project. This project is a significant
                urban redevelopment initiative aimed at transforming former
                railway areas between the main railway station (Hbf) and Pasing
                into vibrant, mixed-use neighborhoods.
              </p>
            </div>
          </div>
        </section>
        <section className="our-mission-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Our mission</h1>
              <p style={{ textAlign: "justify" }}>
                Our mission is to transform <i> Paketposthalle</i> into a
                sustainable, community-driven, and innovative mixed-use space.
                By integrating cutting-edge technology and urban design
                principles, the project prioritizes ecological building
                practices, accessible public spaces, and smart mobility
                solutions. Through a dedicated web app, citizens are empowered
                to actively shape the development process, ensuring the project
                reflects collective aspirations while setting a benchmark for
                sustainable urban planning in Munich.
              </p>
            </div>
          </div>
        </section>
        <section className="design-concept-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Design Evolution</h1>
              <p style={{ textAlign: "justify" }}>
                The citizens of Munich came together to collectively help build
                in the site of <i> Paketposthalle</i>. This design celebrates
                the power of collaboration and teamwork. It begins with a single
                block, symbolizing an individual, and evolves into a small group
                of interconnected blocks, representing people uniting and
                pooling their strengths. Ultimately, the intricate and expansive
                structure showcases what can be accomplished when individuals
                and groups work together toward a common goal. This design
                beautifully emphasizes the spirit of unity, cooperation, and the
                creation of something remarkable through collective effort.
              </p>
              <p style={{ textAlign: "justify" }}>
                <b>1. Axis</b> <br />
                Paketposthalle is highlighted as the main attraction through
                strategic axes, connecting the public garden and retail areas to
                enhance accessibility.
                <br />
                <div style={{ textAlign: "center" }}>
                  <img src={axis} style={{ width: "400px" }} />
                </div>
              </p>
              <p style={{ textAlign: "justify" }}>
                <b>2. Paketposthalle</b> <br />
                The design preserves the unique curved roof structure of the
                Paketposthalle, reflected in the tower's double-skin façade and
                building shape to ensure architectural coherence.
                <br />
                <div style={{ textAlign: "center" }}>
                  <img src={paketposthalle} style={{ width: "400px" }} />
                </div>
              </p>
              <p style={{ textAlign: "justify" }}>
                <b>3. Lego</b> <br />
                Inspired by community input, the modular stacking design
                symbolizes unity and flexibility, aligning with collective urban
                aspirations.
                <br />
                <div style={{ textAlign: "center" }}>
                  <img src={lego} style={{ width: "400px" }} />
                </div>
              </p>
              <p style={{ textAlign: "justify" }}>
                <b>4. Sustainability</b> <br />
                Sustainability is a core principle of the design, incorporating
                green spaces, solar panels, etc. These elements aim to create an
                eco-friendly environment that aligns with Munich’s commitment to
                sustainable urban development.
                <br />
                <div style={{ textAlign: "center" }}>
                  <img src={green} style={{ width: "500px" }} />
                </div>
              </p>
            </div>
          </div>
        </section>
        <section className="highrise-news-section">
          <div className="section-content">
            <div className="content-details">
              <h1>Munich and Highrise</h1>
              <p style={{ textAlign: "justify" }}>
                Munich, known for its historic skyline and landmarks like the
                <i> Frauenkirche</i>, has long upheld a 100-meter height limit.
                Recent housing pressures, however, have led to selective
                relaxation of these restrictions, sparking debate. Critics argue
                high-rises could overshadow historic landmarks and disrupt the
                city’s traditional aesthetic. Proponents highlight the benefits
                of densification, including combating urban sprawl, preserving
                green spaces, and aligning with Germany’s sustainability goals.
                Developments in areas like the “Central Railway Lands” promise
                optimized, mixed-use spaces that reduce commutes and promote
                connectivity. Thoughtful high-rise designs offer a chance to
                harmonize Munich’s heritage with sustainable urban growth.
                <div style={{ textAlign: "center" }}>
                  <img src={highrise} style={{ width: "1000px" }} />
                </div>
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}

export default Home;
