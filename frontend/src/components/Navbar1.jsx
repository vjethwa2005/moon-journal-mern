
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/navbar.css";

const Navbar1 = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/signup" ||
    location.pathname === "/login";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          MOON
        </Link>

        {/* Hide hamburger on Login and Signup */}
        {!isAuthPage && (
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}

        {/* Hide navigation links on Login and Signup */}
        {!isAuthPage && (
          <div className={`navbar-btns-container ${menuOpen ? "active" : ""}`}>
            <div className="navbar-btns">
              <ul>
                <li>
                  <a href="/#features" onClick={closeMenu}>Features</a>
                </li>

                <li>
                  <a href="/#about" onClick={closeMenu}>About</a>
                </li>

                <li>
                  <a href="/#why" onClick={closeMenu}>Why Moon</a>
                </li>

                <li>
                  <Link
                    to="/signup"
                    className="signup"
                    id="signup"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Navbar1;
