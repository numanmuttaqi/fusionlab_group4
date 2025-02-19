import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MapboxComponent = () => {
  const mapContainerRef = useRef();
  const mapRef = useRef();

  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoibnVtYW5tdXR0YXFpIiwiYSI6ImNtNzBzejUzcjA0cnEyaXBjN2Z5c2U5NWYifQ.aQ78JT6iFuMeGUaa2xa2PA' ; // add your mapbox token here

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/numanmuttaqi/cm6xdyvsv019z01qrczg1bb3g',
      zoom: 15,
      center: [11.523567,48.147274]
    });

    mapRef.current.on('load', () => {
      mapRef.current.addSource('wms-test-source', {
        type: 'raster',
        tiles: [
          'https://img.nj.gov/imagerywms/Natural2015?bbox={bbox-epsg-3857}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:3857&transparent=true&width=256&height=256&layers=Natural2015'
        ],
        tileSize: 256
      });

      mapRef.current.addLayer(
        {
          id: 'wms-test-layer',
          type: 'raster',
          source: 'wms-test-source',
          paint: {}
        },
        'building'
      );
    });

    return () => {
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
    };
  }, []);

  return <div ref={mapContainerRef} className='mapbox-container'></div>;
};

export default MapboxComponent;
