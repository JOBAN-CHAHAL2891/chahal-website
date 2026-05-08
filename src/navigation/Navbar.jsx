import { useState } from "react";
import { NavLink } from "react-router-dom";

import "./Navbar.css";

function Navbar({ lightMode, setLightMode }) {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav">

      {/* Hamburger Icon */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)} > ☰ </div>
      <div className="front" onClick={() => setLightMode(!lightMode)}> CHAHAL</div>

      {/* Menu */}
      <ul className={menuOpen ? "nav-links open" : "nav-links"}>

        <li><NavLink to="/" onClick={() => setMenuOpen(false)}> Home</NavLink></li>
        <li><NavLink to="/services" onClick={() => setMenuOpen(false)}> Services</NavLink></li>
        <li><NavLink to="/projects" onClick={() => setMenuOpen(false)}> Projects</NavLink></li>
        <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}> Contact Me</NavLink></li>
      </ul>
    </div>
  );
}

export default Navbar;