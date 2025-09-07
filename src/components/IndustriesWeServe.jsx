import React from "react";

export default function IndustriesWeServe() {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50">
      <div className="w-[85%] mx-auto">
        {/* Section heading */}
        <div className="text-center mb-12">
          <h6 className="uppercase tracking-wide text-blue-600 font-semibold">
            Industries
          </h6>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Customized Solutions, Tailored for Your Industry's Success
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Experience precision, efficiency, and innovation designed to meet
            the evolving needs of your industry.
          </p>
          <a
            href="#"
            className="mt-6 btn-wide inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium px-8 py-3 rounded-full shadow-md transition-transform transform hover:-translate-y-1 hover:shadow-lg"
          >
            View More
          </a>
        </div>

        {/* Agile block */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            We’re incomparably Agile
          </h2>
          <p className="mt-4 text-gray-600">
            We’re a team of passionate technophiles who believe that successful
            tech innovations demand frequent, data-driven iterations.
          </p>
          <p className="mt-2 text-gray-600">
            We design, develop, and scale software solutions that help the world
            work better. Our agile, product-led engineering process enables
            rapid iterations and smarter decision-making — empowering businesses
            to adapt seamlessly to evolving user needs and market dynamics.
          </p>
        </div>
      </div>
    </section>
  );
}
