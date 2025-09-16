import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm px-3">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">💰 Tap2Track</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/") ? "active" : ""}`} to="/">
                🏠 Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/expenses") ? "active" : ""}`} to="/expenses">
                📉 Expenses
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/income") ? "active" : ""}`} to="/income">
                💸 Income
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/statistics") ? "active" : ""}`} to="/statistics">
                📊 Statistics
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
