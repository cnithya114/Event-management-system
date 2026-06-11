import Navbar from "../components/Navbar";

function Events() {

  return (

    <div className="events-page">

      <Navbar />

      {/* Background Animation */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>

      <div className="container py-5">

        <h1 className="text-center text-white fw-bold mb-5 mt-5">
          All Events
        </h1>

        {/* Events Row */}
        <div className="row g-5 mt-3">

          {/* MUSIC EVENTS */}

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop"
                alt="concert"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Music Concert
                </h3>

                <p className="text-light mt-3">
                  Enjoy unforgettable live music concerts and energetic experiences.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop"
                alt="concert"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Live Band Show
                </h3>

                <p className="text-light mt-3">
                  Experience amazing live band performances and crowd celebrations.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?q=80&w=1200&auto=format&fit=crop"
                alt="concert"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Rock Music Night
                </h3>

                <p className="text-light mt-3">
                  Enjoy powerful rock music nights with exciting stage performances.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          {/* WEDDING EVENTS */}

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
                alt="wedding"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Wedding Celebration
                </h3>

                <p className="text-light mt-3">
                  Celebrate luxurious and memorable wedding events beautifully.
                </p>

                <button
  className="btn custom-btn"
  onClick={() => bookEvent("Wedding Event")}
>
  Book Now
</button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop"
                alt="wedding"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Reception Party
                </h3>

                <p className="text-light mt-3">
                  Elegant reception parties with luxury decorations and lighting.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop"
                alt="wedding"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Outdoor Wedding
                </h3>

                <p className="text-light mt-3">
                  Beautiful outdoor wedding arrangements with premium decorations.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          {/* BIRTHDAY EVENTS */}

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1200&auto=format&fit=crop"
                alt="birthday"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Birthday Party
                </h3>

                <p className="text-light mt-3">
                  Make birthdays joyful and colorful with premium party setups.
                </p>

                <button
  className="btn custom-btn"
  onClick={() => bookEvent("Birthday Party")}
>
  Book Now
</button>
              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop"
                alt="birthday"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Kids Birthday
                </h3>

                <p className="text-light mt-3">
                  Fun-filled kids birthday parties with games and decorations.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop"
                alt="birthday"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Surprise Party
                </h3>

                <p className="text-light mt-3">
                  Organize memorable surprise birthday parties for loved ones.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          {/* DJ EVENTS */}

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop"
                alt="dj"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  DJ Night Party
                </h3>

                <p className="text-light mt-3">
                  Enjoy electrifying music and unforgettable DJ night experiences.
                </p>

                <button
  className="btn custom-btn"
  onClick={() => bookEvent("DJ Night Party")}
>
  Book Now
</button>
              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop"
                alt="dj"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  EDM Festival
                </h3>

                <p className="text-light mt-3">
                  Dance with energetic EDM beats and colorful party lights.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="event-card">

              <img
                src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1200&auto=format&fit=crop"
                alt="dj"
                className="event-img"
              />

              <div className="p-4">

                <h3 className="fw-bold text-white">
                  Neon Dance Party
                </h3>

                <p className="text-light mt-3">
                  Experience exciting neon dance parties with vibrant music vibes.
                </p>

                <button className="btn custom-btn">
                  View Details
                </button>

              </div>

            </div>
          </div>

        </div>

      </div>

      <style>
        {`

        .events-page{
          min-height:100vh;
          padding-bottom:50px;

          background: linear-gradient(
            135deg,
            #38bdf8,
            #818cf8,
            #c084fc,
            #f472b6
          );

          background-size:400% 400%;
          animation: gradientMove 12s ease infinite;

          position:relative;
          overflow:hidden;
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

        .event-card{
          background:rgba(255,255,255,0.12);

          border-radius:25px;

          overflow:hidden;

          backdrop-filter:blur(10px);

          box-shadow:0 10px 30px rgba(0,0,0,0.2);

          transition:0.4s;

          height:100%;
        }

        .event-card:hover{
          transform:translateY(-10px);
        }

        .event-img{
          width:100%;
          height:250px;
          object-fit:cover;
        }

        .custom-btn{
          background:white;
          border:none;
          color:black;
          font-weight:bold;
          border-radius:50px;
          padding:12px 25px;
          margin-top:15px;
        }

        .custom-btn:hover{
          background:black;
          color:white;
        }

        .circle{
          position:absolute;
          border-radius:50%;
          background:rgba(255,255,255,0.1);

          animation:float 8s infinite ease-in-out;
        }

        .circle1{
          width:250px;
          height:250px;
          top:10%;
          left:5%;
        }

        .circle2{
          width:180px;
          height:180px;
          bottom:10%;
          right:5%;
          animation-delay:2s;
        }

        .circle3{
          width:120px;
          height:120px;
          top:50%;
          right:35%;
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

export default Events;