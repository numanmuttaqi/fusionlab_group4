import { useState } from "react";

function InfoPoint() {
  const [openPoint, setOpenPoint] = useState(null);

  const handleMouseEnter = (point) => {
    setOpenPoint(point);
  };

  const handleMouseLeave = () => {
    setOpenPoint(null);
  };

  const points = [
    {
      id: "twin-gardens",
      label: "Twin Gardens",
      area: "110m²",
      floors: 5,
      functions: { Residential: "90%", Commercial: "10%" },
      capacity: "300 people",
    },
    {
      id: "garden-of-eden",
      label: "Garden of Eden",
      area: "85m²",
      floors: 2,
      functions: ["Residential", "Commercial"],
      capacity: "500 people",
    },
    {
      id: "g-residence",
      label: "G Residence",
      area: "120m²",
      floors: 10,
      functions: ["Residential", "Commercial"],
      capacity: "200 people",
    },
    {
      id: "a-residence",
      label: "A Residence",
      area: "95m²",
      floors: 8,
      functions: ["Residential", "Commercial"],
      capacity: "150 people",
    },
    {
      id: "m-residence",
      label: "M Residence",
      area: "100m²",
      floors: 6,
      functions: ["Residential", "Commercial"],
      capacity: "250 people",
    },
    {
      id: "c-hall",
      label: "C Hall",
      area: "150m²",
      floors: 1,
      functions: ["Residential", "Commercial"],
      capacity: "1000 people",
    },
  ];

  return (
    <>
      {points.map((point) => (
        <div key={point.id} className={`point-container ${point.id}`}>
          {" "}
          {/* Added container with unique key */}
          <div
            className={`point ${point.id}`}
            onMouseEnter={() => handleMouseEnter(point.id)}
            onMouseLeave={handleMouseLeave}
          ></div>
          <div
            className={`point-info ${point.id} ${
              openPoint === point.id ? "open" : ""
            }`}
          >
            <h3 className="point-header">{point.label}</h3>
            <p className="point-paragraph">
              {`Total area: ${point.area}`}
              <br />
              {`Number of floors: ${point.floors}`}
              <br />
              {`Building functions: `}
              {Object.entries(point.functions).map(([func, percent], index) => (
                <span key={index}>
                  {func} ({percent})
                  {index < Object.entries(point.functions).length - 1
                    ? ", "
                    : ""}
                </span>
              ))}
              <br />
              {`Capacity: ${point.capacity}`}
            </p>
          </div>
        </div>
      ))}
    </>
  );
}

export default InfoPoint;
