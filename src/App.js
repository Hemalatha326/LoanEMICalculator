import "./styles.css";
import { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState("");
  const [interest, setInterest] = useState("");
  const [totalPayment, setTotalPayment] = useState("");
  const [error, setError] = useState("");

  const calculateEMI = () => {
    const P = Number(amount);
    const annualRate = Number(rate);
    const N = Number(tenure);

    if (amount === "" || rate === "" || tenure === "") {
      setError("Please fill in all fields.");
      return;
    }

    if (P <= 0 || annualRate < 0 || N <= 0 || !Number.isInteger(N)) {
      setError(
        "Please enter valid positive values. Interest rate cannot be negative."
      );
      return;
    }

    const R = annualRate / 12 / 100;

    let emiValue;

    if (R === 0) {
      emiValue = P / N;
    } else {
      emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    }

    const totalAmount = emiValue * N;
    const totalInterest = totalAmount - P;

    setEmi(emiValue.toFixed(2));
    setInterest(totalInterest.toFixed(2));
    setTotalPayment(totalAmount.toFixed(2));
    setError("");
  };

  return (
    <div className="App">
      <h1>Loan EMI Calculator</h1>

      <input
        type="number"
        placeholder="Loan Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Interest Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Tenure (Months)"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
      />

      <br />
      <br />

      <button onClick={calculateEMI}>Calculate EMI</button>

      {error && <p className="error">{error}</p>}

      {emi && (
        <div className="result">
          <h2>Monthly EMI: ₹{emi}</h2>
          <h2>Total Interest: ₹{interest}</h2>
          <h2>Total Payment: ₹{totalPayment}</h2>
        </div>
      )}
    </div>
  );
}
