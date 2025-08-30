import React, { useState } from "react";

function RecordPayment() {
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Cash");

  const handleSubmit = (e) => {
    e.preventDefault();
    const payment = {
      customer,
      amount,
      method,
      date: new Date().toLocaleString(),
    };

    const stored = JSON.parse(localStorage.getItem("payments") || "[]");
    stored.push(payment);
    localStorage.setItem("payments", JSON.stringify(stored));

    setCustomer("");
    setAmount("");
    setMethod("Cash");
    alert("Payment recorded!");
  };

  return (
    <div className="container">
      <h2>Record a Payment</h2>
      <form onSubmit={handleSubmit}>
        <label>Customer</label>
        <input
          type="text"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          required
        />

        <label>Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Method</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option>Cash</option>
          <option>Card</option>
          <option>Mobile Money</option>
        </select>

        <button type="submit">Save Payment</button>
      </form>
    </div>
  );
}

export default RecordPayment;
