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
      area: "84000 m²",
      floors: 21,
      functions: { Office: "85%", Retail: "15%" },
      capacity: "1000 people",
    },
    {
      id: "garden-of-eden",
      label: "Garden of Eden",
      area: "7500m²",
      floors: 0,
      functions: { Leisure: "100%" },
      capacity: "100 people",
    },
    {
      id: "g-residence",
      label: "G Residence",
      area: "30400 m²",
      floors: 14,
      functions: { Residential: "75%", Retail: "25%" },
      capacity: "200 people",
    },
    {
      id: "a-residence",
      label: "A Residence",
      area: "25400 m²",
      floors: 10,
      functions: { Residential: "80%", Retail: "20%" },
      capacity: "200 people",
    },
    {
      id: "m-residence",
      label: "M Residence",
      area: "30400 m²",
      floors: 14,
      functions: { Residential: "75%", Retail: "25%" },
      capacity: "200 people",
    },
    {
      id: "c-hall",
      label: "C Hall",
      area: "15561 m²",
      floors: 1,
      functions: { Retail: "100%" },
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
