import React, { useState } from "react";
import "./App.css";

function App() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [si, setSi] = useState(null);

  const calculateSI = () => {
    const simpleInterest = (principal * rate * time) / 100;
    setSi(simpleInterest);
  };

  return (
    <div className="container">
      <h1>Simple Interest Calculator</h1>

      <input
        type="number"
        placeholder="Enter Principal Amount"
        value={principal}
        onChange={(e) => setPrincipal(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Time (Years)"
        value={time} 
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={calculateSI}>Calculate</button>

      {si !== null && (
        <div className="result">
          Simple Interest = ₹{si}
        </div>
      )}
    </div>
  );
}

export default App;