import Navbar from "../components/Navbar";
import { useEffect } from "react";

function Home() {
  useEffect(() => {

  const isLoggedIn =
    localStorage.getItem("login");

  if (!isLoggedIn) {

    window.location.href = "/login";
  }

}, []);
  return (
    <div className="home-page">

      <Navbar />

      {/* Animated Background Circles */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>
      <div className="circle circle4"></div>

      {/* Hero Section */}
      <div className="container hero-section">

        <div className="row align-items-center min-vh-100">

          {/* Left */}
          <div className="col-lg-6 text-white">

            <h1 className="main-title">
              Create Amazing
              <br />
              Events Easily
            </h1>

            <p className="hero-text mt-4">
              Organize concerts, weddings and birthday
              parties with a modern event management system.
            </p>

            <div className="mt-5 d-flex gap-3">

  <button className="btn custom-btn1">
    Explore Events
  </button>

  <button
    className="btn custom-btn3"
    onClick={() => alert("Event Booked Successfully 🎉")}
  >
    Book Now
  </button>

</div>

          </div>

          {/* Right */}
          <div className="col-lg-6 mt-5 mt-lg-0">

            <div className="event-card">

              <h2 className="text-white fw-bold mb-4">
                Featured Events
              </h2>

              <div className="event-item">
                Live Music Concert
              </div>

              <div className="event-item">
                Luxury Wedding Party
              </div>

              <div className="event-item">
                Birthday Celebration
              </div>

              <div className="event-item">
                DJ Night Festival
              </div>

            </div>

          </div>

        </div>

      </div>

      <style>
        {`

          .home-page{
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

          .hero-section{
            position:relative;
            z-index:2;
          }

          .main-title{
            font-size:75px;
            font-weight:800;
            line-height:90px;
          }

          .hero-text{
            font-size:22px;
            color:#f1f5f9;
            width:90%;
          }

          .custom-btn1{
            background:white;
            color:black;
            border:none;
            padding:14px 35px;
            border-radius:50px;
            font-weight:700;
            transition:0.4s;
          }
            .custom-btn3{
  background:white;
  color:black;
  border:none;
  padding:14px 35px;
  border-radius:50px;
  font-weight:700;
  transition:0.4s;
}

.custom-btn3:hover{
  transform:translateY(-5px);
  background:#f8fafc;
}ellame perfect but login pag

          .custom-btn1:hover{
            transform:translateY(-5px);
          }

          .custom-btn2{
            border:2px solid white;
            color:white;
            padding:14px 35px;
            border-radius:50px;
            font-weight:700;
            transition:0.4s;
          }

          .custom-btn2:hover{
            background:white;
            color:black;
          }

          .event-card{
            background: rgba(255,255,255,0.12);
            padding:40px;
            border-radius:30px;
            box-shadow:0 10px 30px rgba(0,0,0,0.2);
          }

          .event-item{
            background: rgba(255,255,255,0.18);
            color:white;
            padding:18px;
            border-radius:18px;
            margin-bottom:15px;
            font-size:18px;
            font-weight:600;
            transition:0.4s;
          }

          .event-item:hover{
            transform:translateX(10px);
            background: rgba(255,255,255,0.3);
          }

          .circle{
            position:absolute;
            border-radius:50%;
            background:rgba(255,255,255,0.15);
            animation: float 8s infinite ease-in-out;
          }

          .circle1{
            width:220px;
            height:220px;
            top:10%;
            left:5%;
          }

          .circle2{
            width:120px;
            height:120px;
            top:20%;
            right:10%;
            animation-delay:2s;
          }

          .circle3{
            width:180px;
            height:180px;
            bottom:10%;
            left:20%;
            animation-delay:4s;
          }

          .circle4{
            width:260px;
            height:260px;
            bottom:-5%;
            right:15%;
            animation-delay:1s;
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

export default Home;