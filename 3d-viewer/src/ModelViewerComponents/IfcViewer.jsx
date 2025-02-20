/* eslint-disable no-unused-vars */
import * as WEBIFC from "web-ifc";
import * as BUI from "@thatopen/ui";
import * as OBC from "@thatopen/components";
import * as OBF from "@thatopen/components-front";
import * as CUI from "@thatopen/ui-obc";
import { Link } from "react-router-dom";
import Forum from "./Forum";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import VR from "../assets/images/VR.png";

const IfcViewer = () => {
  const containerRef = useRef(null);
  const propertiesPanelRef = useRef(null);

  useEffect(() => {
    BUI.Manager.init();
    CUI.Manager.init();

    // Initialize the scene and components
    const components = new OBC.Components();
    const worlds = components.get(OBC.Worlds);
    const world = worlds.create(); // No generic type here

    world.scene = new OBC.SimpleScene(components);
    world.renderer = new OBF.PostproductionRenderer(
      components,
      containerRef.current
    );
    world.camera = new OBC.SimpleCamera(components);

    world.camera.controls.setLookAt(200, 100, 200, 100, 10, -10);
    world.scene.setup();

    const grids = components.get(OBC.Grids);
    const grid = grids.create(world);
    grid.config.color.set(0x444444);

    const viewCube = document.createElement("bim-view-cube");
    viewCube.camera = world.camera.three;
    const existingViewCube =
      containerRef.current.querySelector("bim-view-cube");
    if (existingViewCube) {
      existingViewCube.remove();
    }
    containerRef.current.append(viewCube);

    world.camera.controls.addEventListener("update", () =>
      viewCube.updateOrientation()
    );

    components.init();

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
      const file = await fetch("/ifc/models/PostBlocVerde.ifc");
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

      // properties table

      const indexer = components.get(OBC.IfcRelationsIndexer);
      await indexer.process(model);

      const [propertiesTable, updatePropertiesTable] =
        CUI.tables.elementProperties({
          components,
          fragmentIdMap: {},
        });

      propertiesTable.preserveStructureOnFilter = true;
      propertiesTable.expanded = true;

      // element highlighter

      const highlighter = components.get(OBF.Highlighter);
      highlighter.setup({ world });

      highlighter.events.select.onHighlight.add((fragmentIdMap) => {
        updatePropertiesTable({ fragmentIdMap });
      });

      // postproduction

      const postproduction = world.renderer.postproduction;
      postproduction.enabled = true;
      postproduction.customEffects.excludedMeshes.push(grid.three);
      const ao = postproduction.n8ao.configuration;

      // minimap

      const maps = new OBC.MiniMaps(components);
      const map = maps.create(world);

      // Create the minimap container if it doesn't exist
      let mapContainer = document.getElementById("minimap");
      if (!mapContainer) {
        mapContainer = document.createElement("div");
        mapContainer.id = "minimap";
        document.body.appendChild(mapContainer); // Append to the body or another parent container
      }

      // Ensure the map and renderer exist before applying styles
      if (map && map.renderer) {
        const canvas = map.renderer.domElement;
        canvas.style.borderRadius = "12px";
        mapContainer.appendChild(canvas);
        map.resize();
        map.zoom = 0.01;
        map.frontOffset = 50;
      } else {
        console.error("Map or renderer is not initialized.");
      }

      const mapSize = map.getSize();

      // properties panel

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
          <bim-panel active label="User control panel">
            <bim-panel-section label="Element Properties">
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
                    label="Fit IFC model" 
                    @click="${() => {
                      world.camera.controls.fitToSphere(bbox, true);
                    }}">  
                  </bim-button>
                  <bim-checkbox checked="true" label="Minimap Enabled" 
                    @change="${function (event) {
                      map.enabled = event.target.value;
                    }}">
                  </bim-checkbox>

                  <bim-checkbox checked="true" label="Minimap Visible" 
                    @change="${function (event) {
                      map.config.visible = event.target.value;
                    }}">
                  </bim-checkbox>

                  <bim-checkbox checked label="Lock rotation" 
                    @change="${function (event) {
                      map.config.lockRotation = event.target.value;
                    }}">
                  </bim-checkbox>

                  <bim-number-input 
                    slider label="Zoom" value="${
                      map.zoom
                    }" min="0.01" max="0.5" step="0.01" 
                    @change="${function (event) {
                      map.config.zoom = event.target.value;
                    }}">
                  </bim-number-input>

                  <bim-number-input 
                    slider label="Front offset" value="${
                      map.frontOffset
                    }" min="0" max="50" step="1" 
                    @change="${function (event) {
                      map.config.frontOffset = event.target.value;
                    }}">
                  </bim-number-input>

                  <div style="display: flex; gap: 12px">

                    <bim-number-input slider value="${
                      mapSize.x
                    }" pref="Size X" min="100" max="500" step="10"              
                      @change="${function (event) {
                        map.config.sizeX = event.target.value;
                      }}">
                    </bim-number-input>        

                    <bim-number-input slider value="${
                      mapSize.y
                    }" pref="Size Y" min="100" max="500" step="10"            
                      @change="${function (event) {
                        map.config.sizeY = event.target.value;
                      }}">
                    </bim-number-input>
                  </div>
                </bim-panel-section>
                <bim-panel-section collapsed label="Custom effects" >
        <bim-checkbox checked label="Custom effects"
          @change="${function (event) {
            postproduction.setPasses({ custom: event.target.value });
          }}">
        </bim-checkbox>    
        
        <bim-checkbox checked label="Gamma Correction"
          @change="${function (event) {
            postproduction.customEffects.glossEnabled = event.target.value;
          }}">
        </bim-checkbox>   
      
        <bim-number-input 
          slider step="0.01" label="Opacity" 
          value="${postproduction.customEffects.opacity}" min="0" max="1"
          @change="${function (event) {
            postproduction.customEffects.opacity = event.target.value;
          }}">
        </bim-number-input>  
            
        <bim-number-input 
          slider step="0.1" label="Tolerance" 
          value="${postproduction.customEffects.tolerance}" min="0" max="6"
          @change="${function (event) {
            postproduction.customEffects.tolerance = event.target.value;
          }}">
        </bim-number-input> 
                      
        <bim-color-input label="Line color" 
          @input="${function (event) {
            const color = new THREE.Color(event.target.value.color);
            postproduction.customEffects.lineColor = color.getHex();
          }}">
        </bim-color-input>  
      
        <bim-number-input 
          slider label="Gloss exponent" step="0.1" 
          value="${postproduction.customEffects.glossExponent}" min="0" max="5"
          @change="${function (event) {
            postproduction.customEffects.glossExponent = event.target.value;
          }}">
        </bim-number-input>    
           
        <bim-number-input 
          slider label="Max gloss" step="0.05" 
          value="${postproduction.customEffects.maxGloss}" min="-2" max="2"
          @change="${function (event) {
            postproduction.customEffects.maxGloss = event.target.value;
          }}">
        </bim-number-input>  
                  
        <bim-number-input 
          slider label="Min gloss" step="0.05" 
          value="${postproduction.customEffects.minGloss}" min="-2" max="2"
          @change="${function (event) {
            postproduction.customEffects.minGloss = event.target.value;
          }}">
        </bim-number-input> 
        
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
          <button className="enter-vr-button">
            <img src={VR} style={{ height: "50px", width: "50px" }}></img>
          </button>
        </Link>
      </div>
      <div className="ifc-viewer">
        <div ref={containerRef} id="container" />
        <div className="properties-displayer" ref={propertiesPanelRef}></div>
      </div>
      <Forum />
    </div>
  );
};

export default IfcViewer;
