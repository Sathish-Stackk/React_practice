
import { useState } from "react";
import QRCode from "qrcode";

function QRCodeGenerator() {
  const [text, setText] = useState("");
  const [qr, setQr] = useState("");

  const generateQR = async () => {
    if (!text.trim()) return;

    const image = await QRCode.toDataURL(text);
    setQr(image);
  };

  return (
    <div>
      <h2>QR Code Generator</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter text or URL"
      />

      <button onClick={generateQR}>Generate QR</button>

      {qr && (
        <div>
          <img src={qr} alt="Generated QR Code" width="200" />
          <br />
          <a href={qr} download="my-qrcode.png">
            Download QR Code
          </a>
        </div>
      )}
    </div>
  );
}

export default QRCodeGenerator;
