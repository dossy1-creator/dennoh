import React, { useState } from "react";

function Forms() {
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Cash");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPayment = {
      customer,
      amount,
      method,
      date: new Date().toLocaleString(),
    };

    const existing = JSON.parse(localStorage.getItem("payments") || "[]");
    existing.push(newPayment);
    localStorage.setItem("payments", JSON.stringify(existing));

    setCustomer("");
    setAmount("");
    setMethod("Cash");
    alert("Payment recorded successfully!");
  };

  return (
    <div className="card">
      <h2>Record Payment</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option>Cash</option>
          <option> Debit Card</option>
          <option>Mobile Money</option>
        </select>
        <button type="submit" className="btn">
          Save Payment
        </button>
      </form>
    </div>
  );
}

export default Forms;
