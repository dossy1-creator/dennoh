import React, { useState, useEffect } from "react";



function Dashboard() {
  const [payments, setPayments] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); // stores ORIGINAL index in payments[]
  const [editData, setEditData] = useState({ customer: "", amount: "", method: "Cash" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("payments") || "[]");
    setPayments(stored);
  }, []);

  const updateStorage = (data) => {
    setPayments(data);
    localStorage.setItem("payments", JSON.stringify(data));
  };

  const deletePayment = (originalIndex) => {
    const updated = payments.filter((_, idx) => idx !== originalIndex);
    updateStorage(updated);
  };

  const startEdit = (originalIndex) => {
    setEditingIndex(originalIndex);
    setEditData(payments[originalIndex]);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditData({ customer: "", amount: "", method: "Cash" });
  };

  const saveEdit = (originalIndex) => {
    const updated = [...payments];
    updated[originalIndex] = editData;
    updateStorage(updated);
    setEditingIndex(null);
  };

  // Build a filtered view that *keeps original indices*
  const filtered = payments
    .map((p, idx) => ({ ...p, _idx: idx }))
    .filter((p) => p.customer.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="dashboard">
      <h2>Payment History</h2>

      {/* Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by customer name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <ul className="payment-list">
          {filtered.map((p) => (
            <li key={p._idx} className="payment-item">
              {editingIndex === p._idx ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editData.customer}
                    onChange={(e) => setEditData({ ...editData, customer: e.target.value })}
                  />
                  <input
                    type="number"
                    value={editData.amount}
                    onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
                  />
                  <select
                    value={editData.method}
                    onChange={(e) => setEditData({ ...editData, method: e.target.value })}
                  >
                    <option>Cash</option>
                    <option>Card</option>
                    <option>Mobile Money</option>
                  </select>

                  {/* Save / Cancel with emoji "icons" */}
                  <button className="save-btn" onClick={() => saveEdit(p._idx)}>
                    💾 Save
                  </button>
                  <button className="cancel-btn" onClick={cancelEdit}>
                    ✖️ Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <p className="customer">{p.customer}</p>
                    <p className="details">
                      {p.method} • {p.date}
                    </p>
                  </div>
                  <div className="actions">
                    <p className="amount">${p.amount}</p>
                    <button className="edit-btn" onClick={() => startEdit(p._idx)}>
                      ✏️ Edit
                    </button>
                    <button className="delete-btn" onClick={() => deletePayment(p._idx)}>
                      🗑️ Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
