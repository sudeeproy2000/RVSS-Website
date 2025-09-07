import React from "react";

export default function IFPD() {
  const featuresTop = [
    {
      title: "Fast Response",
      icon: "https://altop.com/wp-content/uploads/2024/03/fast-response-1.webp",
    },
    {
      title: "Finger Touch",
      icon: "https://altop.com/wp-content/uploads/2024/03/finger-touch-1.webp",
    },
    {
      title: "Zero Bonding",
      icon: "https://altop.com/wp-content/uploads/2024/03/zero-bonding-1.webp",
    },
    {
      title: "4K Ultra HD",
      icon: "https://altop.com/wp-content/uploads/2024/03/4k-ultra-hd-1.webp",
    },
  ];

  const featuresLeft = [
    {
      title: "Taiwan Screen",
      icon: "https://cdn-icons-png.flaticon.com/512/1046/1046874.png",
    },
    {
      title: "4 GB, 32 GB",
      icon: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
    },
    {
      title: "4mm Tempered Glass",
      icon: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
    },
  ];

  const featuresRight = [
    {
      title: "Android 11",
      icon: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
    },
    {
      title: "Type-C Charging",
      icon: "https://cdn-icons-png.flaticon.com/512/3068/3068886.png",
    },
    {
      title: "Wi-Fi Module",
      icon: "https://cdn-icons-png.flaticon.com/512/906/906343.png",
    },
  ];

  // Reusable Icon component with consistent sizing
  const IconBox = ({ icon, title }) => (
    <div className="flex flex-col items-center text-center group w-24 sm:w-28 md:w-32">
      {/* Fixed square container for uniform icons */}
      <div
        className="flex items-center justify-center 
                      h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 
                      bg-gray-800/40 rounded-xl p-3"
      >
        <img
          src={icon}
          alt={title}
          className="h-full w-full object-contain filter invert brightness-0 
                     group-hover:brightness-200 transition"
        />
      </div>
      <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-300 group-hover:text-cyan-400 transition">
        {title}
      </p>
    </div>
  );

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative">
      <div className="w-[90%] mx-auto text-center">
        {/* Heading */}
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 
                       bg-gradient-to-r from-cyan-400 to-blue-500 
                       bg-clip-text text-transparent"
        >
          Interactive Flat Panel Display{" "}
          <span className="text-gray-200">(IFPD)</span>
        </h2>

        {/* Main Layout */}
        <div className="flex flex-col items-center relative">
          {/* ✅ Top Features - horizontal across all devices */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-14">
            {featuresTop.map((f, idx) => (
              <IconBox key={idx} {...f} />
            ))}
          </div>

          <div className="flex w-full justify-center items-center relative">
            {/* Left Features (desktop only) */}
            <div className="hidden md:flex flex-col gap-14 items-center absolute left-0">
              {featuresLeft.map((f, idx) => (
                <IconBox key={idx} {...f} />
              ))}
            </div>

            {/* Product Image */}
            <img
              src="ifpd.png"
              alt="IFPD"
              className="max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-3xl 
                         mx-auto rounded-xl shadow-2xl 
                         hover:scale-105 transition duration-500"
            />

            {/* Right Features (desktop only) */}
            <div className="hidden md:flex flex-col gap-14 items-center absolute right-0">
              {featuresRight.map((f, idx) => (
                <IconBox key={idx} {...f} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Description */}
        <p className="mt-12 text-xs sm:text-sm md:text-base text-gray-400 max-w-4xl mx-auto leading-relaxed">
          QR Scanner for Whiteboard | Multiple Gesture | Polling | Wi-Fi Screen
          | Android & Air Play | Broadcasting (Optional) | Screen Recording |
          Multi-User | Multi-Split Screen
        </p>
      </div>
    </section>
  );
}
