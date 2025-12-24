import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          PUROHIDHAR
        </Link>
        <div>
          <Link className="nav-link d-inline" to="/rituals">Rituals</Link>
        </div>
      </div>
    </nav>
  );
}
