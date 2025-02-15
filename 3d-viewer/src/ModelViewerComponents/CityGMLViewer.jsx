import { useControls } from "leva";
import * as Cesium from "cesium";
import Forum from "./Forum";
import { Link } from "react-router-dom";

function CityGMLViewer() {
  return (
    <div>
	<iframe
        src="https://ion.cesium.com/stories/viewer/?id=475212e2-7dd4-4497-a0b3-f95821d46fd9"
        width="100%"
        height="1100px"
        frameBorder="0"
        title="Cesium Story"
        />
      
    </div>
  );
};

export default CityGMLViewer;
