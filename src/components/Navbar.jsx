import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  return (
    <nav
      className="navbar navbar-expand-lg px-4 py-3 position-fixed top-0 w-100"
      style={{
        zIndex: "1000",
        background: "rgba(0,0,0,0.2)",
      }}
    >

      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand text-white fw-bold fs-2"
          to="/"
        >
          EMS
        </Link>

        {/* Menu */}
        <div className="d-flex gap-3">

          {/* Home */}
          <Link
            to="/"
            className={`btn rounded-pill px-4 fw-semibold ${
              location.pathname === "/"
                ? "btn-light text-dark"
                : "btn-outline-light text-white"
            }`}
          >
            Home
          </Link>

          {/* Events */}
          <Link
            to="/events"
            className={`btn rounded-pill px-4 fw-semibold ${
              location.pathname === "/events"
                ? "btn-light text-dark"
                : "btn-outline-light text-white"
            }`}
          >
            Events
          </Link>

          {/* Login Button */}
          {location.pathname !== "/events" && (
            <Link
              to="/login"
              className={`btn rounded-pill px-4 fw-semibold ${
                location.pathname === "/login"
                  ? "btn-light text-dark"
                  : "btn-outline-light text-white"
              }`}
            >
              Login
            </Link>
          )}

          {/* Logout Button */}
          {location.pathname === "/events" && (
            <Link
              to="/logout"
              className="btn btn-danger rounded-pill px-4 fw-semibold"
            >
              Logout
            </Link>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;