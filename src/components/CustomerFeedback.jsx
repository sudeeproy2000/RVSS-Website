import React from "react";
import Marquee from "react-fast-marquee";

export default function CustomerFeedback() {
  const feedbacks = [
    {
      name: "Amit Sharma",
      role: "CEO, TechNova Solutions",
      feedback:
        "Their digital solutions have completely transformed the way we operate. The team is highly professional and responsive.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Verma",
      role: "Operations Head, EduCore",
      feedback:
        "The digital classroom platform they built for us has improved student engagement and simplified teacher workflows.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rahul Mehta",
      role: "Product Manager, FinEdge",
      feedback:
        "Their agile approach helped us quickly adapt to market changes. Exceptional quality and timely delivery!",
      img: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      name: "Sneha Iyer",
      role: "Director, HealthPlus",
      feedback:
        "We’ve seen incredible improvements in efficiency since adopting their healthcare software solutions.",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50">
      <div className="w-[90%] mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What Our Customers Say
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Hear from some of our clients who have experienced real results with
          our software solutions.
        </p>
      </div>

      {/* Marquee with feedback cards */}
      <Marquee pauseOnHover={true} gradient={false} speed={60}>
        {feedbacks.map((f, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-xl p-6 w-80 border border-gray-200 mx-4"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={f.img}
                alt={f.name}
                className="w-12 h-12 rounded-full border"
              />
              <div>
                <h4 className="font-semibold text-gray-800">{f.name}</h4>
                <p className="text-sm text-blue-600">{f.role}</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              “{f.feedback}”
            </p>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
