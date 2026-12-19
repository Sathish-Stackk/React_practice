
npm install react-easy-crop
import { useState } from "react";
import Cropper from "react-easy-crop";

function ImageCropper() {
  const [image, setImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [crop, setCrop] = useState({ x: 0, y: 0 });

  const uploadImage = e => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div>
      <h2>Image Cropper</h2>

      <input type="file" accept="image/*" onChange={uploadImage} />

      {image && (
        <>
          <div style={{
            position: "relative",
            height: 300,
            width: "100%",
            maxWidth: 400
          }}>
            <Cropper
              image={image}
              crop={crop}
              zoom={zoom}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
            />
          </div>

          <label>Zoom: {zoom.toFixed(1)}</label>

          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={zoom}
            onChange={e => setZoom(Number(e.target.value))}
          />
        </>
      )}
    </div>
  );
}

export default ImageCropper;
