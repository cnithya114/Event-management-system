import Navbar from "../components/Navbar";

function Login() {

  const handleLogin = () => {

  localStorage.setItem(
    "login",
    "true"
  );

  alert("Login Successful");

  window.location.href = "/";
};
  return (

    <div className="login-page">

      <Navbar />

      {/* Background Circles */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>

      <div className="container d-flex justify-content-center align-items-center min-vh-100">

        <div className="login-card">

          <h1 className="text-center text-white fw-bold mb-4">
            Welcome Back
          </h1>

          <p className="text-center text-light mb-5">
            Login to continue
          </p>

          {/* Email */}
          <div className="mb-4">

            <label className="text-white mb-2">
              Email Address
            </label>

            <input
              type="email"
              className="form-control custom-input"
              placeholder="Enter your email"
            />

          </div>

          {/* Password */}
          <div className="mb-4">

            <label className="text-white mb-2">
              Password
            </label>

            <input
              type="password"
              className="form-control custom-input"
              placeholder="Enter your password"
            />

          </div>

          {/* Login Button */}
          <button
            className="btn login-btn w-100"
            onClick={handleLogin}
          >
            Login
          </button>

        </div>

      </div>

      <style>
        {`

        .login-page{
          min-height:100vh;
          overflow:hidden;
          position:relative;

          background: linear-gradient(
            135deg,
            #38bdf8,
            #818cf8,
            #c084fc,
            #f472b6
          );

          background-size:400% 400%;
          animation: gradientMove 12s ease infinite;
        }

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

        .login-card{
          width:450px;
          padding:45px;
          background:rgba(255,255,255,0.12);
          border-radius:30px;
          box-shadow:0 10px 30px rgba(0,0,0,0.25);
        }

        .custom-input{
          height:55px;
          border:none;
          border-radius:15px;
          background:rgba(255,255,255,0.2);
          color:white;
        }

        .custom-input::placeholder{
          color:#f1f1f1;
        }

        .custom-input:focus{
          box-shadow:none;
          background:rgba(255,255,255,0.3);
          color:white;
        }

        .login-btn{
          height:55px;
          border:none;
          border-radius:50px;
          background:white;
          color:black;
          font-weight:700;
          transition:0.4s;
        }

        .login-btn:hover{
          background:black;
          color:white;
        }

        .circle{
          position:absolute;
          border-radius:50%;
          background:rgba(255,255,255,0.15);
          animation:float 8s infinite ease-in-out;
        }

        .circle1{
          width:220px;
          height:220px;
          top:10%;
          left:5%;
        }

        .circle2{
          width:150px;
          height:150px;
          bottom:10%;
          right:8%;
          animation-delay:2s;
        }

        .circle3{
          width:100px;
          height:100px;
          top:50%;
          right:30%;
          animation-delay:4s;
        }

        @keyframes float{
          0%{
            transform:translateY(0px);
          }

          50%{
            transform:translateY(-30px);
          }

          100%{
            transform:translateY(0px);
          }
        }

        `}
      </style>

    </div>

  );
}

export default Login;