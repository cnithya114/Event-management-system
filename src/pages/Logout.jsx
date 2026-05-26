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
        alignItems: "center",

        background:
          "linear-gradient(135deg,#38bdf8,#818cf8,#c084fc,#f472b6)",

        backgroundSize: "400% 400%",
        animation: "gradientMove 12s ease infinite",
      }}
    >

      <div
        style={{
          width: "420px",
          padding: "50px",
          borderRadius: "30px",

          background: "rgba(255,255,255,0.12)",

          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",

          textAlign: "center",
        }}
      >

        <h1
          style={{
            color: "white",
            fontWeight: "bold",
          }}
        >
          Logged Out
        </h1>

        <p
          style={{
            color: "#f1f1f1",
            marginTop: "15px",
          }}
        >
          You have logged out successfully
        </p>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "25px",
            border: "none",
            padding: "14px 35px",
            borderRadius: "50px",
            background: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Login Again
        </button>

      </div>

      <style>
        {`
          @keyframes gradientMove{
            0%{
              background-position:0% 50%;
            }

            50%{
              background-position:100% 50%;
            }

            100%{
              background-position:0% 50%;
            }
          }
        `}
      </style>

    </div>

  );
}

export default Logout;