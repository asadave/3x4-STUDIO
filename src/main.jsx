import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#111",
      color: "#fff",
      display: "grid",
      placeContent: "center",
      textAlign: "center",
      fontFamily: "Arial"
    }}>
      <h1>3 × 4 STUDIO</h1>
      <p>AI Professional Photo Studio</p>
      <button>Suratga tushish</button>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
