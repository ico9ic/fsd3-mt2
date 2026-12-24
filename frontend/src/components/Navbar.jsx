import { NavLink } from 'react-router-dom';

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link nav-link--active' : 'nav-link';

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true">CF</span>
          <div>
            <span className="navbar__title">CampusCare</span>
            <span className="navbar__subtitle">Facility Complaint System</span>
          </div>
        </NavLink>

        <nav className="navbar__links" aria-label="Primary navigation">
          <NavLink to="/" end className={getLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/complaints" className={getLinkClass}>
            All Complaints
          </NavLink>
          <NavLink to="/submit" className={getLinkClass}>
            Submit Complaint
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
