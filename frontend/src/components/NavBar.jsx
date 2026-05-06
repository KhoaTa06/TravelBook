// Generative AI was utilized to generate this code
// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar d-flex align-items-center justify-content-between">
      <NavLink to="/" className="navbar-brand">✈ TravelBook</NavLink>
      <div className="navbar-center d-flex align-items-center">
        <NavLink to="/trips"    className="nav-link">Trips</NavLink>
        <NavLink to="/calendar" className="nav-link">Calendar</NavLink>
        <NavLink to="/map"      className="nav-link">Map</NavLink>
        <NavLink to="/chat"     className="nav-link">Chat</NavLink>
        <NavLink to="/notifications" className="nav-link">Notifications</NavLink>
        <NavLink to="/friends"  className="nav-link">Friends</NavLink>
        <NavLink to="/billing"  className="nav-link">Billing</NavLink>
      </div>
      <div className="navbar-right d-flex align-items-center gap-2">
        <span className="navbar-user">{user?.username}</span>
        <button className="btn-secondary btn btn-outline-secondary" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}
