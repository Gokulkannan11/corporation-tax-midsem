import React from "react";

function Report({ baseTariff, houseTax, drainageTax, maintenanceTax, totalTax }) {
  return (
    <div className="report">
      <h3>📋 Tax Report</h3>
      <p>Base Tariff: {baseTariff}</p>
      <p>House Tax: {houseTax.toFixed(2)}</p>
      <p>Drainage Tax: {drainageTax.toFixed(2)}</p>
      <p>Maintenance Tax: {maintenanceTax.toFixed(2)}</p>
      <h4>Total Tax: {totalTax.toFixed(2)}</h4>
    </div>
  );
}

export default Report;
