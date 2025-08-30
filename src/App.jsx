import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import Forms from "./Components/Forms";
import Dashboard from "./Components/Dashboard";
import LoginPage from "./Pages/LoginPage";   
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      {isLoggedIn ? (
        <div className="container">
          <nav className="navbar">
            <header className="navbar">
              <h1>HOPEMART SUPERMARKET</h1>
              <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/record">Record Payment</Link></li>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li>
                  {/* ✅ Logout button */}
                  <button 
                    onClick={handleLogout} 
                    style={{ marginLeft: "1rem", background: "red", color: "white", border: "none", padding: "0.5rem 1rem", borderRadius: "5px", cursor: "pointer" }}                      
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </header>
          </nav>

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/record" element={<Forms />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      ) : (
        <LoginPage onLogin={setIsLoggedIn} />  
      )}
    </Router>
  );
}

export default App;
