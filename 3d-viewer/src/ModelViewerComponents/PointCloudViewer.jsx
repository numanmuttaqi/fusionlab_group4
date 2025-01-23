import pointcloud from "../assets/images/pointcloud.jpg";

function PointCloudViewer() {
  return (
    <div className="point-cloud-page">
      <img src={pointcloud} style={{ width: "100vw", marginTop: "-30px" }} />
    </div>
  );
}

export default PointCloudViewer;
