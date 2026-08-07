# Fusion Lab 3D Urban Viewer

Fusion Lab is an interactive web app for presenting an urban design proposal through 3D model exploration, spatial analysis, and lightweight public feedback tools. The app combines architectural visualization, map-based analysis, model viewers, and an embedded AI/chat assistant in one browser-based portfolio project.

## Goals

- Present an urban design project as an interactive digital experience.
- Let users explore different spatial data formats, including IFC, CityGML, and point-cloud/OBJ model data.
- Show analysis results through maps, images, and popup carousels.
- Support feedback through a citizen forum with posts, comments, and likes.
- Provide an embedded chatbox/LLM assistant for project-related guidance inside the model viewer experience.

## Architecture

```text
Browser
  -> Vite + React frontend
     -> React Router pages and nested model-viewer routes
     -> Static assets from 3d-viewer/public
     -> Mapbox, Cesium iframe, Three.js, IFC viewer tools
     -> Chatbase embedded LLM/chatbox
     -> Axios calls to local Express API for forum data

Express backend
  -> server.js
  -> REST endpoints for posts, comments, and likes
  -> MongoDB Atlas through Mongoose
```

The frontend lives in `3d-viewer/`. The backend is `server.js` at the repository root.

## Main Routes

| Route | Component | Functionality |
| --- | --- | --- |
| `/model-viewer` | `ModelViewer` | Main model viewer hub with navigation to model types, info points, footer, and embedded LLM/chatbox. |
| `/model-viewer/ifc` | `IfcViewer` | Loads and displays the IFC building model from `public/ifc/models/PostBlocVerde.ifc`; includes the citizen forum overlay. |
| `/model-viewer/citygml` | `CityGMLViewer` | Embeds a Cesium ion story for city-scale 3D context. |
| `/model-viewer/point-cloud` | `PointCloudViewer` | Loads the `PF.obj` model with Three.js and OrbitControls for interactive inspection. |
| `/model-viewer/ifc/vr` | `VRViewer` | Provides a WebXR/React Three Fiber VR scene for immersive model interaction. |
| `/analysis-results` | `AnalysisResults` | Shows Mapbox-based analysis context and image carousel popups for design analysis results. |

## Chatbox / LLM

The chatbox is implemented in `3d-viewer/src/ModelViewerComponents/LLM.jsx`. It injects the Chatbase embed script into the page and is mounted inside `ModelViewer`, so the assistant appears during the model-viewer experience. This works as a lightweight project assistant layer without requiring a custom backend for LLM responses.

## Local Development

Run the backend:

```bash
npm install
npm start
```

Run the frontend:

```bash
cd 3d-viewer
npm install
npm run dev
```

Open the app at the Vite local URL, usually `http://127.0.0.1:5173/`.
