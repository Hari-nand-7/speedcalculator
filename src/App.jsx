import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    const d = parseFloat(distance);
    const t = parseFloat(time);
    const s = parseFloat(speed);

    if (!isNaN(d) && !isNaN(t) && isNaN(s)) {
      setSpeed((d / t).toFixed(2));
      setResult(`Speed = ${d / t} units/time`);
    } else if (!isNaN(s) && !isNaN(t) && isNaN(d)) {
      setDistance((s * t).toFixed(2));
      setResult(`Distance = ${s * t} units`);
    } else if (!isNaN(d) && !isNaN(s) && isNaN(t)) {
      setTime((d / s).toFixed(2));
      setResult(`Time = ${d / s} units`);
    } else {
      setResult("⚠️ Please enter exactly 2 values.");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4"> Speed Calculator</h2>

      <input
        type="number"
        className="form-control mb-3"
        placeholder="Enter Distance"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-3"
        placeholder="Enter Time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-3"
        placeholder="Enter Speed"
        value={speed}
        onChange={(e) => setSpeed(e.target.value)}
      />

      <button className="btn btn-primary w-100" onClick={calculate}>
        Calculate
      </button>

      {result && <div className="alert alert-info text-center mt-3">{result}</div>}
    </div>
  );
}

export default App;
