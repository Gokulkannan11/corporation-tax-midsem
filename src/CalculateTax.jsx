import React, { useState } from "react";
import Report from "./Report";

function CalculateTax() {
  const [baseTariff, setBaseTariff] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [totalTax, setTotalTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [totalBill, setTotalBill] = useState(0);
  const [fine, setFine] = useState(0);

  // Tax components
  const [houseTax, setHouseTax] = useState(0);
  const [drainageTax, setDrainageTax] = useState(0);
  const [maintenanceTax, setMaintenanceTax] = useState(0);

  // Calculate Tax
  const handleSubmit = (e) => {
    e.preventDefault();
    if (baseTariff === 0) {
      alert("Enter Base Tariff greater than 0!");
      return;
    }
    const ht = 0.1 * baseTariff;
    const dt = 0.06 * (baseTariff + ht);
    const mt = 0.05 * baseTariff;
    const total = Number(baseTariff) + ht + dt + mt;

    setHouseTax(ht);
    setDrainageTax(dt);
    setMaintenanceTax(mt);
    setTotalTax(total);
    setTotalBill(total - Number(advanceAmount));
  };

  // Check Discount
  const handleCheckDiscount = () => {
    let discountPercent = 0;
    if (totalTax >= 100 && totalTax <= 4000) discountPercent = 5;
    else if (totalTax >= 4001 && totalTax <= 5000) discountPercent = 10;
    else if (totalTax >= 5001 && totalTax <= 6000) discountPercent = 12;
    else if (totalTax >= 6001 && totalTax <= 7000) discountPercent = 14;

    const discountAmount = (discountPercent / 100) * totalTax;
    setDiscount(discountAmount);
    setTotalBill(totalTax - discountAmount);
  };

  // Check Payment (Fine)
  const handleCheckPayment = () => {
    const payDate = new Date(paymentDate);
    const lastDt = new Date(lastDate);

    if (lastDt > payDate) {
      alert("Last date of payment should be less than Payment Date");
      return;
    }

    const diffDays = (payDate - lastDt) / (1000 * 60 * 60 * 24);
    let finePercent = 0;

    if (diffDays < 30) finePercent = 10;
    else if (diffDays >= 31 && diffDays <= 60) finePercent = 15;
    else if (diffDays > 60) finePercent = 25;

    const fineAmount = (finePercent / 100) * totalBill;
    setFine(fineAmount);
    setTotalBill(totalBill + fineAmount);
  };

  const handleReset = () => {
    setBaseTariff(0);
    setAdvanceAmount(0);
    setPaymentDate("");
    setLastDate("");
    setTotalTax(0);
    setDiscount(0);
    setTotalBill(0);
    setFine(0);
    setHouseTax(0);
    setDrainageTax(0);
    setMaintenanceTax(0);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label>Base Tariff:</label>
          <input
            type="number"
            value={baseTariff}
            onChange={(e) => setBaseTariff(Number(e.target.value))}
          />
        </div>

        <div className="form-group">
          <label>Advance Amount:</label>
          <input
            type="number"
            value={advanceAmount}
            onChange={(e) => setAdvanceAmount(Number(e.target.value))}
          />
        </div>

        <div className="form-group">
          <label>Payment Date:</label>
          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Last Date of Payment:</label>
          <input
            type="date"
            value={lastDate}
            onChange={(e) => setLastDate(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button type="submit">Calculate Total Tax</button>
          <button type="button" onClick={handleCheckDiscount}>
            Check Discount
          </button>
          <button type="button" onClick={handleCheckPayment}>
            Check Payment
          </button>
          <button type="button" className="reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {totalTax !== 0 && (
        <Report
          baseTariff={baseTariff}
          houseTax={houseTax}
          drainageTax={drainageTax}
          maintenanceTax={maintenanceTax}
          totalTax={totalTax}
        />
      )}

      <div className="results">
        {discount !== 0 && <p>💰 Discount: {discount.toFixed(2)}</p>}
        {fine !== 0 && <p>⚠️ Fine: {fine.toFixed(2)}</p>}
        {totalBill !== 0 && <h3>✅ Total Bill Amount: {totalBill.toFixed(2)}</h3>}
      </div>
    </div>
  );
}

export default CalculateTax;
