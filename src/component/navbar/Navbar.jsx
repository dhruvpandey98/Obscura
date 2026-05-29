import './Navbar.css';
import logo from '../logo/logo.jpg';

const Navbar = () => {
  return (
    <div>
      <nav className='navbar'>
        <div className="left">
            <img src={logo} alt="Logo" className="logo" />
        </div>
        <div className="right">
            <ul>
                <li><a href='#'>Our Story</a></li>
                <li><a href='#'>Menu</a></li>
                <li><a href='#'>Experience</a></li>
                <li><a href='#'>Gallery</a></li>
                <li><a href='#'>Visit</a></li>
                
            </ul>
        </div>
        <div className="btn">
          <button>RESERVE A TABLE</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
