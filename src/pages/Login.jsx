import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (email && password) {

      localStorage.setItem("login", "true");

      window.location.href = "/";

    } else {

      alert("Enter Email and Password");
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#38bdf8,#818cf8,#c084fc,#f472b6)"
      }}
    >

      <div
        style={{
          width: "400px",
          padding: "40px",
          background: "white",
          borderRadius: "20px"
        }}
      >

        <h2 className="text-center mb-4">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;