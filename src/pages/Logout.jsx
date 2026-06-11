function Logout() {

  const handleLogout = () => {

    localStorage.removeItem("login");

    window.location.href = "/login";
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >

      <button
        className="btn btn-danger"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Logout;