function CityGMLViewer() {
  const url =
    // "https://www.3dcitydb.org/3dcitydb-web-map/2.0.0/3dwebclient/index.html?t=3DCityDB-Web-Map-Client&s=false&ts=0&la=40.698004&lo=-74.009229&h=1230.897&hd=13.1&p=-26.33&r=0&l_0=u%3Dhttps%253A%252F%252Fwww.3dcitydb.net%252F3dcitydb%252Ffileadmin%252Fpublic%252F3dwebclientprojects%252FNYC-Model-20170501%252FBuilding_gltf%252FBuilding_gltf_collada_MasterJSON.json%26n%3DBuildings%26ld%3DCOLLADA%252FKML%252FglTF%26lp%3Dfalse%26lc%3Dtrue%26gv%3D1.0%26a%3Dtrue%26tdu%3Dhttps%253A%252F%252Fdocs.google.com%252Fspreadsheets%252Fd%252F1DbkMUSYW_YlE48MUxH5fak56uaCL8QXNrBgEr0gfuCY%26ds%3DGoogleSheets%26tt%3DHorizontal%26gc%3D%26il%3D125%26al%3D1.7976931348623157e%252B308%26ac%3D200%26av%3D200%26msse%3D16&sw=";
    "http://127.0.0.1:5500/3dwebclient/index.html?t=3DCityDB-Web-Map-Client&s=false&ts=0&la=48.141836&lo=11.524991&h=831.985&hd=348.55&p=-30.58&r=0&l_0=u%3Dhttp%253A%252F%252F127.0.0.1%253A5500%252F3dwebclient%252FcityModel_geometry_MasterJSON.json%26n%3DMunich_data%26ld%3DCOLLADA%252FKML%252FglTF%26lp%3Dfalse%26lc%3Dtrue%26gv%3D2.0%26a%3Dtrue%26tdu%3D%26ds%3DGoogleSheets%26tt%3DHorizontal%26gc%3D%26il%3D125%26al%3D1.7976931348623157e%252B308%26ac%3D200%26av%3D200%26msse%3D16&bm=imageryType%3Dwms%26url%3Dhttp%253A%252F%252Flocalhost%253A8080%252Fgeoserver%252FMunich_Data%252Fwms%253FSERVICE%253DWMS%2526VERSION%253D1.1.1%2526REQUEST%253DGetMap%2526FORMAT%253Dimage%25252Fjpeg%2526TRANSPARENT%253Dtrue%2526STYLES%2526LAYERS%253DMunich_Data%25253AMunich_data%2526EXCEPTIONS%253Dapplication%25252Fvnd.ogc.se_inimage%2526SRS%253DEPSG%25253A25832%2526WIDTH%253D768%2526HEIGHT%253D614%2526BBOX%253D674720.5869985647%25252C5324410.029795723%25252C704034.0942830939%25252C5347844.474589461%26name%3DMunich_data%26iconUrl%3D%26tooltip%3D%26layers%3DMunich_data%26tileStyle%3D%26tileMatrixSetId%3D%26additionalParameters%3D%26proxyUrl%3D&tr=name%3DTerran%26iconUrl%3D%26tooltip%3D%26url%3Dhttps%253A%252F%252Fweb3d.basemap.de%252Fcesium%252Fdgm5-mesh%252F&sw=showOnStart%3Dfalse";
  return (
    <div style={{ height: "100vh" }}>
      {/* Use iframe to display CityGML */}
      <iframe
        src={url}
        width="100%"
        height="100%"
        style={{ border: "none" }}
        title="CityGML Model"
      />
    </div>
  );
}

export default CityGMLViewer;
