const JadooLandingPage: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 overflow-x-hidden">
      <nav className="flex items-center justify-between px-8 md:px-20 py-6">
        <div
          className="text-3xl font-bold text-gray-900"
          style={{ fontFamily: "'Volkhov', serif" }}
        >
          Jadoo
        </div>
        <ul className="hidden md:flex items-center gap-10 text-gray-600 font-medium text-sm">
          <li>
            <a href="#" className="nav-link hover:text-gray-900">
              Destinations
            </a>
          </li>
          <li>
            <a href="#" className="nav-link hover:text-gray-900">
              Hotels
            </a>
          </li>
          <li>
            <a href="#" className="nav-link hover:text-gray-900">
              Flights
            </a>
          </li>
          <li>
            <a href="#" className="nav-link hover:text-gray-900">
              Bookings
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="#" className="text-gray-600 hover:text-gray-900">
            Login
          </a>
          <a
            href="#"
            className="border border-[#F1A501] text-[#F1A501] hover:bg-[#F1A501] hover:text-white px-5 py-2 rounded-lg transition duration-300 font-semibold"
          >
            Sign up
          </a>
          <span className="text-gray-400 font-normal">EN</span>
        </div>
      </nav>
      <section className="relative min-h-[90vh] flex items-center px-8 md:px-20 pt-8 pb-32 overflow-hidden bg-white">
        <div className="blob absolute top-0 right-0 w-125 h-125 bg-linear-to-br from-amber-100 to-orange-100 opacity-80 z-0"></div>
        <div className="plane absolute top-12 right-52 z-10">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <path
              d="M8 32L56 8L44 56L28 36L8 32Z"
              fill="#F1A501"
              opacity=".9"
            />
            <path d="M28 36L32 56L38 44" fill="#DF6951" opacity=".8" />
          </svg>
        </div>
        <div
          className="plane absolute bottom-32 left-[55%] z-10"
          style={{ animationDelay: "2s" }}
        >
          <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
            <path
              d="M8 32L56 8L44 56L28 36L8 32Z"
              fill="#DF6951"
              opacity=".7"
            />
          </svg>
        </div>
        <div className="absolute bottom-20 right-20 z-0 opacity-20 grid grid-cols-5 gap-2">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-orange-400"></div>
          ))}
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center w-full gap-10">
          <div className="flex-1 max-w-xl fade-up">
            <p className="text-[#DF6951] font-semibold text-sm tracking-widest uppercase mb-4">
              Best Destinations Around The World
            </p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-[#181E4B] mb-6">
              Travel, enjoy
              <br />
              and live a{" "}
              <span className="relative inline-block">
                new
                <span className="absolute bottom-1 left-0 right-0 h-1 bg-[#DF6951] rounded-full opacity-60"></span>
              </span>
              <br />
              and full life
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-sm">
              Built Wiber tortor sublime bottom really sun lit in it. Pretense
              to experience a heightened listening. Post given wit they wait
              found for this.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="bg-[#F1A501] text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-amber-200 hover:bg-amber-500 transition hover:-translate-y-1 inline-block"
              >
                Find out more
              </a>
              <button className="flex items-center gap-3 text-gray-600 hover:text-[#F1A501] transition group">
                <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:shadow-orange-200 transition">
                  <svg
                    className="w-4 h-4 text-[#DF6951] ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
                <span className="font-medium text-sm">Play Demo</span>
              </button>
            </div>
          </div>
          <div className="flex-1 relative flex justify-center items-end">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-100 opacity-60 blur-2xl z-0"></div>
            <div className="relative z-10 w-85 h-100 flex items-end justify-center">
              <img
                src="/images/traveler.jpeg"
                alt="Happy Traveler"
                className="w-full h-full object-cover object-top rounded-[40px] shadow-2xl"
              />
            </div>
            <div className="float-1 absolute top-6 -left-2 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 min-w-38.75 z-20">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg">
                🏖️
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Trip to</p>
                <p className="text-xs font-bold text-gray-800">
                  Bali, Indonesia
                </p>
              </div>
            </div>
            <div className="float-2 absolute bottom-16 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 z-20">
              <p className="text-[10px] text-gray-400 mb-1">Upcoming Flight</p>
              <div className="flex items-center gap-2">
                <span className="text-lg">✈️</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">28 April</p>
                  <p className="text-[10px] text-gray-400">12:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-12 fade-up delay-3">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#181E4B]">500+</p>
            <p className="text-xs text-gray-400 mt-1">Destinations</p>
          </div>
          <div className="w-px bg-gray-200 my-1"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#181E4B]">1M+</p>
            <p className="text-xs text-gray-400 mt-1">Happy Travelers</p>
          </div>
          <div className="w-px bg-gray-200 my-1"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#181E4B]">5 ★</p>
            <p className="text-xs text-gray-400 mt-1">Top Rated</p>
          </div>
        </div>
      </section>
      <section className="py-20 px-8 md:px-20 bg-white">
        <div className="text-center mb-14 fade-up">
          <p className="text-[#DF6951] text-sm font-semibold tracking-widest uppercase mb-2">
            Category
          </p>
          <h2 className="text-4xl font-bold text-[#181E4B]">
            We Offer Best Services
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="card-hover bg-white rounded-2xl p-6 text-center shadow-md fade-up delay-1">
            <div className="w-14 h-14 mx-auto mb-4 bg-blue-50 rounded-xl flex items-center justify-center text-3xl">
              🌤️
            </div>
            <h3 className="text-sm font-bold text-[#181E4B] mb-2">
              Calculated Weather
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Built Wiber tortor sublime bottom really sun lit in it. Pretense
              to experience a registered listening.
            </p>
          </div>
          <div className="card-hover bg-[#DF6951] rounded-2xl p-6 text-center shadow-xl fade-up delay-2">
            <div className="w-14 h-14 mx-auto mb-4 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-3xl">
              ✈️
            </div>
            <h3 className="text-sm font-bold text-white mb-2">Best Flights</h3>
            <p className="text-xs text-white opacity-80 leading-relaxed">
              Long-crested thinking that goes seriously well that you want to
              find a best flight for you.
            </p>
          </div>
          <div className="card-hover bg-white rounded-2xl p-6 text-center shadow-md fade-up delay-3">
            <div className="w-14 h-14 mx-auto mb-4 bg-green-50 rounded-xl flex items-center justify-center text-3xl">
              🎉
            </div>
            <h3 className="text-sm font-bold text-[#181E4B] mb-2">
              Local Events
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Roman uluru heart that is in it. Pretense it more a expressed
              listening. We have customised services.
            </p>
          </div>
          <div className="card-hover bg-white rounded-2xl p-6 text-center shadow-md fade-up delay-4">
            <div className="w-14 h-14 mx-auto mb-4 bg-yellow-50 rounded-xl flex items-center justify-center text-3xl">
              ⚙️
            </div>
            <h3 className="text-sm font-bold text-[#181E4B] mb-2">
              Customization
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              We deliver customised creative services for military customers,
              customize your stay however you wish.
            </p>
          </div>
        </div>
      </section>
      <style>{`
        @keyframes blobMorph {
          0%   { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
          100% { border-radius: 45% 55% 40% 60% / 60% 40% 55% 45%; }
        }
        .blob {
          animation: blobMorph 8s ease-in-out infinite alternate;
        }
        
        @keyframes floatY {
          0%   { transform: translateY(0px); }
          100% { transform: translateY(-12px); }
        }
        .float-1 {
          animation: floatY 3.5s ease-in-out infinite alternate;
        }
        .float-2 {
          animation: floatY 4.5s ease-in-out infinite alternate;
          animation-delay: 1s;
        }
        
        @keyframes planeFly {
          0%   { transform: translate(0,0) rotate(-15deg); }
          100% { transform: translate(12px,-16px) rotate(-10deg); }
        }
        .plane {
          animation: planeFly 5s ease-in-out infinite alternate;
        }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          animation: fadeUp 0.7s ease both;
        }
        .delay-1 { animation-delay: 0.15s; }
        .delay-2 { animation-delay: 0.30s; }
        .delay-3 { animation-delay: 0.45s; }
        .delay-4 { animation-delay: 0.60s; }
        
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 2px;
          background: #F1A501;
          transition: 0.3s;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        
        .card-hover {
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 48px rgba(0,0,0,0.13);
        }
      `}</style>
    </div>
  );
};

export default JadooLandingPage;
