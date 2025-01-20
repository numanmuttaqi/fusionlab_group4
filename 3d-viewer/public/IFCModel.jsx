import { useEffect, useRef } from "react";
import * as OBC from "@thatopen/components";
import * as WEBIFC from "web-ifc";

const IFCModel = () => {
  const groupRef = useRef();

  useEffect(() => {
    if (!groupRef.current) return;

    // Initialize ThatOpenCompany components
    const components = new OBC.Components();
    components.init();

    const fragmentIfcLoader = components.get(OBC.IfcLoader);

    const loadIfc = async () => {
      await fragmentIfcLoader.setup();

      // Exclude IFC categories
      const excludedCats = [WEBIFC.IFCREINFORCINGELEMENT];
      for (const cat of excludedCats) {
        fragmentIfcLoader.settings.excludedCategories.add(cat);
      }

      // Fetch and load the IFC file
      try {
        const response = await fetch("../public/ifc/models/paketposthalle.ifc");
        const buffer = await response.arrayBuffer();
        const model = await fragmentIfcLoader.load(new Uint8Array(buffer));

        // Add the IFC model to the group
        model.name = "house";
        groupRef.current.add(model);
      } catch (error) {
        console.error("Error loading IFC:", error);
      }
    };

    loadIfc();

    // Cleanup
    return () => {
      if (groupRef.current) {
        groupRef.current.clear();
      }
    };
  }, []);

  return <group ref={groupRef} />;
};

export default IFCModel;
