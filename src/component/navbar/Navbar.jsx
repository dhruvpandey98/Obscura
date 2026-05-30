import { useState } from 'react';
import './Navbar.css';
import logo from '../logo/logo.jpg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      <nav className='navbar'>

        <div className="left">
          <img src={logo} alt="Logo" className="logo" />
        </div>

        {/* Mobile full-screen menu */}
        <div className={`right ${menuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#menu" onClick={closeMenu}>Menu</a></li>
            <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
            <li><a href="#gallery" onClick={closeMenu}>Gallery</a></li>
            <li><a href="#visit" onClick={closeMenu}>Visit</a></li>
          </ul>
          <div className="btn mobile-btn">
            <button><a href="#visit" onClick={closeMenu}>RESERVE A TABLE</a></button>
          </div>
        </div>

        {/* Desktop reserve button */}
        <div className="btn desktop-btn">
          <button><a href="#visit">RESERVE A TABLE</a></button>
        </div>

        {/* Hamburger — animates to X when open */}
        <div
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;
