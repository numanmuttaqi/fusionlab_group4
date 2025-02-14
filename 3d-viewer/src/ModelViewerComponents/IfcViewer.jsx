import * as WEBIFC from "web-ifc";
import * as BUI from "@thatopen/ui";
import * as OBC from "@thatopen/components";
import * as OBF from "@thatopen/components-front";
import * as CUI from "@thatopen/ui-obc";
import { Link } from "react-router-dom";
import Forum from "./Forum";
import { useEffect, useRef } from "react";

const IfcViewer = () => {
  const containerRef = useRef(null);
  const propertiesPanelRef = useRef(null);

  useEffect(() => {
    BUI.Manager.init();
    // Initialize the scene and components
    const components = new OBC.Components();
    const worlds = components.get(OBC.Worlds);
    const world = worlds.create(); // No generic type here

    world.scene = new OBC.SimpleScene(components);
    world.renderer = new OBC.SimpleRenderer(components, containerRef.current);
    world.camera = new OBC.SimpleCamera(components);

    components.init();

    world.camera.controls.setLookAt(200, 100, 200, 130, 10, -10);
    world.scene.setup();

    const grids = components.get(OBC.Grids);
    grids.create(world);

    // Make background transparent
    world.scene.three.background = null;

    // Setup the IFC fragment loader
    const fragments = components.get(OBC.FragmentsManager);
    const fragmentIfcLoader = components.get(OBC.IfcLoader);

    // Set up WASM
    const setupWasm = async () => {
      await fragmentIfcLoader.setup();

      // Exclude certain categories
      const excludedCats = [
        WEBIFC.IFCTENDONANCHOR,
        WEBIFC.IFCREINFORCINGBAR,
        WEBIFC.IFCREINFORCINGELEMENT,
      ];
      for (const cat of excludedCats) {
        fragmentIfcLoader.settings.excludedCategories.add(cat);
      }

      // Additional conversion settings
      fragmentIfcLoader.settings.webIfc.COORDINATE_TO_ORIGIN = true;
    };

    setupWasm();

    // Load IFC file
    const loadIfc = async () => {
      const file = await fetch("../public/ifc/models/ourModel.ifc");
      const data = await file.arrayBuffer();
      const buffer = new Uint8Array(data);
      const model = await fragmentIfcLoader.load(buffer);
      model.name = "paketposthalle";
      world.scene.three.add(model);

      const fragmentBbox = components.get(OBC.BoundingBoxer);
      fragmentBbox.add(model);

      const bbox = fragmentBbox.getMesh();
      fragmentBbox.reset();

      fragments.onFragmentsLoaded.add((model) => {
        console.log(model);
      });

      const indexer = components.get(OBC.IfcRelationsIndexer);
      await indexer.process(model);

      const [propertiesTable, updatePropertiesTable] =
        CUI.tables.elementProperties({
          components,
          fragmentIdMap: {},
        });

      propertiesTable.preserveStructureOnFilter = true;
      // propertiesTable.indentationInText = false;
      propertiesTable.expanded = true;

      const highlighter = components.get(OBF.Highlighter);
      highlighter.setup({ world });

      highlighter.events.select.onHighlight.add((fragmentIdMap) => {
        updatePropertiesTable({ fragmentIdMap });
      });

      const propertiesPanel = BUI.Component.create(() => {
        const onTextInput = (e) => {
          const input = e.target;
          propertiesTable.queryString = input.value !== "" ? input.value : null;
        };

        const expandTable = (e) => {
          const button = e.target;
          propertiesTable.expanded = !propertiesTable.expanded;
          button.label = propertiesTable.expanded ? "Collapse" : "Expand";
        };

        const copyAsTSV = async () => {
          await navigator.clipboard.writeText(propertiesTable.tsv);
        };

        return BUI.html`
          <bim-panel label="Properties">
            <bim-panel-section label="Element Data">
              <div style="display: flex; gap: 0.5rem;">
                <bim-button @click=${expandTable} label=${
          propertiesTable.expanded ? "Collapse" : "Expand"
        }></bim-button> 
                <bim-button @click=${copyAsTSV} label="Copy as TSV"></bim-button> 
              </div> 
              <bim-text-input @input=${onTextInput} placeholder="Search Property" debounce="250"></bim-text-input>
              ${propertiesTable}

            </bim-panel-section>
                  <bim-panel-section collapsed label="Controls">
         
        <bim-button 
          label="Fit BIM model" 
          @click="${() => {
            world.camera.controls.fitToSphere(bbox, true);
          }}">  
        </bim-button>  

      </bim-panel-section>
          </bim-panel>
        `;
      });

      // Assign the properties panel to the ref
      if (propertiesPanelRef.current) {
        propertiesPanelRef.current.innerHTML = "";
        propertiesPanelRef.current.appendChild(propertiesPanel);
      }

      highlighter.events.select.onClear.add(() => {
        updatePropertiesTable({ fragmentIdMap: {} });
      });
    };

    loadIfc();

    // Subscribe to fragments loaded event
    fragments.onFragmentsLoaded.add((model) => {
      console.log(model);
    });

    // Cleanup when the component unmounts
    return () => {
      // Any necessary cleanup like disposing resources
      components.dispose();
    };
  }, []);

  return (
    <div>
      {/* VR Button */}
      <div className="enter-vr-button-container">
        <Link to="/model-viewer/ifc/vr">
          <button className="enter-vr-button">Enter VR</button>
        </Link>
      </div>
      <div className="ifc-viewer">
        <div ref={containerRef} id="container" />;
        <div className="properties-displayer" ref={propertiesPanelRef}></div>
      </div>
      <Forum />
    </div>
  );
};

export default IfcViewer;
