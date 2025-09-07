import React from "react";
import Marquee from "react-fast-marquee";

const TrustedBy = () => {
  const companies = [
    { id: 1, logo: "https://cdn.worldvectorlogo.com/logos/google-icon.svg" },
    { id: 2, logo: "https://cdn.worldvectorlogo.com/logos/amazon-icon-1.svg" },
    { id: 3, logo: "https://cdn.worldvectorlogo.com/logos/microsoft.svg" },
    { id: 4, logo: "https://cdn.worldvectorlogo.com/logos/facebook-3.svg" },
    { id: 5, logo: "https://cdn.worldvectorlogo.com/logos/ibm-11.svg" },
    { id: 6, logo: "https://cdn.worldvectorlogo.com/logos/oracle-6.svg" },
    { id: 7, logo: "https://cdn.worldvectorlogo.com/logos/intel-4.svg" },
    { id: 8, logo: "https://cdn.worldvectorlogo.com/logos/netflix-3.svg" },
    { id: 9, logo: "https://cdn.worldvectorlogo.com/logos/accenture-4.svg" },
    { id: 10, logo: "https://cdn.worldvectorlogo.com/logos/cisco-2.svg" },
  ];

  return (
    <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-gray-900 py-12 text-center">
      <h2 className="text-3xl font-bold text-white mb-4">Trusted By</h2>
      <p className="text-gray-300 mb-8">
        Our technology is trusted by world-leading companies
      </p>

      <Marquee pauseOnHover={true} speed={50} gradient={false}>
        {companies.map((company) => (
          <div
            key={company.id}
            className="flex items-center justify-center mx-8"
          >
            <img
              src={company.logo}
              alt="Company Logo"
              className="h-16 w-auto object-contain filter brightness-0 invert"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default TrustedBy;
