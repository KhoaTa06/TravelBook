//Generative AI was used for this component
// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    onLogin(username.trim(), password.trim());
  };

  return (
    <div className="auth-container container-fluid">
      <div className="auth-card card shadow-lg">
        <div className="auth-logo">✈ TravelBook</div>
        <h1 className="auth-heading h2">Welcome back</h1>
        <p className="auth-subtitle text-body-secondary">Plan trips with your friends — all in one place.</p>
        <form onSubmit={handleSubmit} className="auth-form d-flex flex-column gap-2">
          <div className="field-group mb-1">
            <label className="field-label">Username</label>
            <input className="text-input form-control" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" autoComplete="username" />
          </div>
          <div className="field-group mb-1">
            <label className="field-label">Password</label>
            <input type="password" className="text-input form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" />
          </div>
          <button type="submit" className="btn-primary btn btn-primary auth-btn">Sign in →</button>
        </form>
        <div className="auth-footer text-center">
          Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
