import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MapboxComponent = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);

  // State for every layers
  const [visibleCategories, setVisibleCategories] = useState({
    Buildings: true,
    Transit: true,
    WalkingCycling: true,
    RoadNetwork: true
  });

  const layers = {
    Buildings: ['building-extrusion'], // Buildings
    Transit: [
      'transit-label', 'ferry-aerialway-label', 'bridge-rail', 'bridge-rail-tracks',
      'road-rail', 'road-rail-tracks', 'transit-bridges', 'transit-surface', 'transit-built'
    ], // Transit
    WalkingCycling: [
      'walking-cycling-label', 'barriers-bridges', 'walking-cycling-surface',
      'walking-cycling-tunnels'
    ], //  Walking & Cycling
    RoadNetwork: [
      'road-label', 'road-intersection', 'road-number-shield', 'road-exit-shield',
      'road-pedestrian', 'road-path', 'road-steps', 'road-minor', 'road-major-link',
      'road-primary', 'road-secondary-tertiary', 'road-motorway-trunk', 'road-rail-tracks'
    ] // Road Network
  };

  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoibnVtYW5tdXR0YXFpIiwiYSI6ImNtNzBzejUzcjA0cnEyaXBjN2Z5c2U5NWYifQ.aQ78JT6iFuMeGUaa2xa2PA'; 

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/numanmuttaqi/cm6xdyvsv019z01qrczg1bb3g', 
      zoom: 15,
      center: [11.523567, 48.147274]
    });

    mapRef.current.on('load', () => {
      console.log('Map loaded!');
      // debugging layers from mapbox
      const mapLayers = mapRef.current.getStyle().layers;
      console.log("📌 Layer di Mapbox Style:", mapLayers);
      
      mapLayers.forEach(layer => {
        console.log(`🔹 Layer ID: ${layer.id}, Type: ${layer.type}`);
      });
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  // Toggles function for each category
  const toggleCategory = (category) => {
    if (!mapRef.current) return;

    const isVisible = visibleCategories[category];

    layers[category].forEach(layer => {
      if (mapRef.current.getLayer(layer)) {
        mapRef.current.setLayoutProperty(layer, 'visibility', isVisible ? 'none' : 'visible');
      }
    });

    setVisibleCategories(prev => ({
      ...prev,
      [category]: !isVisible
    }));
  };

  return (
    <div className="map-container">
      {/* Container untuk peta */}
      <div ref={mapContainerRef} className="mapbox-container" />

      {/* Container untuk toggle */}
      <div className="toggle-container">

        {Object.keys(layers).map(category => (
          <button
            key={category}
            onClick={() => toggleCategory(category)}
            className={`toggle-button ${visibleCategories[category] ? '' : 'inactive'}`}
          >
            {visibleCategories[category] ? `Hide ${category}` : `Show ${category}`}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MapboxComponent;