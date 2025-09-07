import React from "react";

export default function Interectivewhiteboard() {
  const products = [
    {
      title: "Display Based Classroom",
      description:
        "Smart AI-driven platforms to automate, optimize, and accelerate your business operations.",
      img: "Display-based-classroom.webp",
    },
    {
      title: "Projection Based Classroom",
      description:
        "Secure, scalable, and reliable cloud platforms tailored to your industry needs.",
      img: "Projection-Based-Classroom.webp",
    },
    {
      title: "Digital Podium/Lectern",
      description:
        "Manage your resources, streamline workflows, and boost efficiency with ERP solutions.",
      img: "Digital Podium-Lectern.webp",
    },
    {
      title: "Classroom Essentials",
      description:
        "Protect your digital assets with next-gen, AI-driven cybersecurity solutions.",
      img: "classroom-essential.webp",
    },
    {
      title: "Smart Camera",
      description:
        "Manage your resources, streamline workflows, and boost efficiency with ERP solutions.",
      img: "smart-camera.webp",
    },
    {
      title: "Kiosk/Signage/Standee",
      description:
        "Protect your digital assets with next-gen, AI-driven cybersecurity solutions.",
      img: "kiosk.webp",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 via-indigo-50 to-gray-50">
      <div className="w-[85%] mx-auto text-center">
        {/* Section heading */}
        <h6 className="uppercase tracking-wide text-blue-600 font-semibold">
          Explore Our Product Category
        </h6>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
          Innovative Products Designed for the Future
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Discover our wide range of cutting-edge digital solutions, built to
          empower your business and accelerate growth in the digital era.
        </p>

        {/* Product Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="card bg-white shadow-md rounded-xl border hover:shadow-lg hover:-translate-y-2 transition transform duration-300"
            >
              <figure className="px-6 pt-6">
                <img
                  src={product.img}
                  alt={product.title}
                  className="rounded-xl h-48 w-full object-cover"
                />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title text-xl font-semibold text-gray-800">
                  {product.title}
                </h2>
                <p className="mt-2 text-gray-600 text-sm">
                  {product.description}
                </p>
                <div className="card-actions mt-4">
                  <button className="btn bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 rounded-full hover:opacity-90 transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
