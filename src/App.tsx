import "react-barcode-scanner/polyfill";
import { BarcodeFormat, BarcodeScanner } from "react-barcode-scanner";
import { useState } from "react";

export default function App() {
  const [barcode, setBarcode] = useState<string>("");

  return (
    <div>
      <h1>Loto Scanner</h1>
      <p>Use your phone camera to scan the barcode for loto.mk</p>
      <img src="./example.jpg" alt="" style={{ width: "250px" }} />
      <div style={{ width: "250px", height: "250px" }}>
        <BarcodeScanner
          onCapture={(value) => {
            const numString = value?.[0]?.rawValue;
            if (numString) {
              setBarcode(numString);
            }
          }}
          options={{ formats: [BarcodeFormat.CODE_128], delay: 500 }}
        />
      </div>
      {barcode !== "" && (
        <form method="post" action="https://loto.mk/Results/BarcodeCheck">
          <p style={{ fontWeight: "bold" }}>Scanned number:</p>
          <p>{barcode}</p>
          <input type="text" name="barkod" hidden={true} value={barcode} />
          <button type="submit" name="potvrdi" style={{ width: "250px", height: "50px" }}>
            CHECK
          </button>
        </form>
      )}
    </div>
  );
}
