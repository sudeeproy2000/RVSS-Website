import React from "react";
import Marquee from "react-fast-marquee";

export default function Certifications() {
  const certifications = [
    {
      id: 1,
      title: "ISO Certified",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/ISO_9001-2015.svg",
    },
    {
      id: 2,
      title: "CE Mark",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6c/CE_mark.svg",
    },
    {
      id: 3,
      title: "FDA Approved",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6d/FDA_logo.svg",
    },
    {
      id: 4,
      title: "FSSAI",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6d/FSSAI_logo.svg",
    },
    {
      id: 5,
      title: "USDA Organic",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/0d/USDA_organic_seal.svg",
    },
    {
      id: 6,
      title: "Fairtrade",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Fairtrade-Logo.svg",
    },
    {
      id: 7,
      title: "GMP Certified",
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/b7/GMP_Certification_Mark.svg",
    },
    {
      id: 8,
      title: "HACCP",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e7/HACCP.svg",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-12 text-center">
      <h2 className="text-3xl font-bold text-cyan-400 mb-4">Certifications</h2>
      <p className="text-gray-300 mb-8">
        Recognized and certified by international standard bodies
      </p>

      <Marquee pauseOnHover={true} speed={50} gradient={false}>
        {[...certifications, ...certifications].map((cert, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center mx-8"
            title={cert.title}
          >
            <img
              src={cert.logo}
              alt={`${cert.title} logo`}
              className="h-16 w-auto object-contain brightness-0 invert"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}
