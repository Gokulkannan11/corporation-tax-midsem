import React from "react";
import CalculateTax from "./CalculateTax";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Corporation Tax Bill Calculator</h1>
      <CalculateTax />
    </div>
  );
}

export default App;
