import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="relative w-full h-screen">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Whitish Overlay */}
      <div className="absolute inset-0 bg-white/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1
          className="text-4xl md:text-6xl font-bold text-gray-800"
          style={{ color: "#070E3D" }}
        >
          Integrated Digital Solutions to Drive Business Excellence
        </h1>
        <h6
          className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl"
          style={{ color: "#070E3D" }}
        >
          Leveraging a decade of IT experience, RVSS focuses on exceptional
          customer experience, providing customized digital solutions that cater
          to the specific needs of your business
        </h6>
        <Link to="request-a-quote" className="mt-6 btn btn-neutral btn-wide">
          Let’s Talk
        </Link>
      </div>
    </div>
  );
}

export default Hero;
