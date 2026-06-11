import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  return (

    <nav
      style={{
        width: "100%",
        padding: "20px 50px",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        background: "rgba(255,255,255,0.15)",
        backdropFilter: "blur(10px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >

      <h3
        style={{
          color: "white",
          margin: 0,
          fontWeight: "bold",
        }}
      >
        Event Management
      </h3>

      <div
        style={{
          display: "flex",
          gap: "15px",
        }}
      >

        <Link
          to="/"
          style={{
            textDecoration: "none",
            padding: "10px 20px",
            borderRadius: "25px",
            color: "white",
            fontWeight: "bold",
            background:
              location.pathname === "/"
                ? "#ffffff"
                : "transparent",
            color:
              location.pathname === "/"
                ? "#000"
                : "#fff",
          }}
        >
          Home
        </Link>

        <Link
          to="/events"
          style={{
            textDecoration: "none",
            padding: "10px 20px",
            borderRadius: "25px",
            fontWeight: "bold",
            background:
              location.pathname === "/events"
                ? "#ffffff"
                : "transparent",
            color:
              location.pathname === "/events"
                ? "#000"
                : "#fff",
          }}
        >
          Events
        </Link>

        <Link
          to="/logout"
          style={{
            textDecoration: "none",
            padding: "10px 20px",
            borderRadius: "25px",
            fontWeight: "bold",
            background: "#ff4d6d",
            color: "white",
          }}
        >
          Logout
        </Link>

      </div>

    </nav>

  );
}

export default Navbar;