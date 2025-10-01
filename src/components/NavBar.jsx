 import { Link } from 'react-router-dom';
import "../css/NavBar.css"

 function NavBar() {
  return (
    <nav className="nav-bar">
      <div className="navbar-brand">
       <Link to="/">MovieApp</Link>
       </div>
       <div className="nav-links">
        <Link to="/home" className="nav-link" >Home</Link>
        <Link to="/favorites" className="nav-link">Favorites</Link>
      </div>
    </nav>
  );
}

export default NavBar;