import React from "react";
import Marquee from "react-fast-marquee";

export default function Softwarec() {
  return (
    <div className="bg-base-100 text-gray-800">
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="hero bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-16 text-white">
        <div className="hero-content flex-col lg:flex-row-reverse w-[90%] md:w-[80%] mx-auto">
          {/* Right side - Image/Illustration */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="School Management Software"
            className="w-72 md:w-96 rounded-lg shadow-2xl"
          />

          {/* Left side - Text */}
          <div className="lg:pr-12 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Smarter School Management, Simplified
            </h1>
            <p className="py-6 text-lg text-gray-200">
              From admissions to instant ID card printing — manage your entire
              school seamlessly with our all-in-one solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn btn-white text-blue-700 font-semibold px-6">
                Request a Demo
              </button>
              <button className="btn btn-outline btn-white px-6">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About the Software */}
      <section className="py-16 w-[90%] md:w-[80%] mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Why Choose Our Software?</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our School Management Software is designed with educators, students,
          and parents in mind. It streamlines daily operations, automates
          repetitive tasks, and ensures transparent communication between all
          stakeholders.
        </p>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-base-200">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Powerful Features</h2>
          <p className="text-gray-600 mt-2">
            Manage everything from attendance to exams with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-[90%] md:w-[80%] mx-auto">
          {[
            {
              title: "Student Management",
              desc: "Maintain complete student records including admission, attendance, grades, and more.",
            },
            {
              title: "Teacher Management",
              desc: "Assign classes, monitor performance, and simplify staff management.",
            },
            {
              title: "Attendance Tracking",
              desc: "Automated attendance system for students and staff with real-time reports.",
            },
            {
              title: "Exam & Results",
              desc: "Create exams, generate results instantly, and share securely with parents.",
            },
            {
              title: "Fee Management",
              desc: "Simplify fee collection with online payments and detailed reports.",
            },
            {
              title: "Parent Portal",
              desc: "Enable parents to track progress, fees, and important updates.",
            },
          ].map((f, idx) => (
            <div
              key={idx}
              className="card bg-white shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="font-semibold text-xl text-blue-600 mb-2">
                {f.title}
              </h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlight Feature */}
      <section className="py-16 w-[90%] md:w-[80%] mx-auto text-center">
        <h2 className="text-3xl font-bold text-indigo-700">
          ⭐ Instant ID Card Print – Our Unique Highlight
        </h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          Say goodbye to waiting! Generate and print professional student ID
          cards instantly with just a few clicks. Customize with school logo,
          student details, and even barcodes or QR codes for smart tracking.
        </p>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="ID Card"
          className="h-40 mx-auto mt-6"
        />
      </section>

      {/* Additional Benefits */}
      <section className="py-16 bg-base-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Additional Benefits</h2>
          <p className="text-gray-600">
            Beyond management, our software helps schools grow smarter.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            "Cloud-Based & Secure",
            "Mobile Friendly",
            "24/7 Support",
            "Customizable Modules",
          ].map((b, i) => (
            <div
              key={i}
              className="badge badge-lg p-4 bg-blue-100 text-blue-700 font-medium"
            >
              {b}
            </div>
          ))}
        </div>
      </section>

      {/* Customer Feedback */}
      <section className="py-16 w-[90%] md:w-[80%] mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">
          What Our Customers Say
        </h2>
        <Marquee gradient={false} speed={50}>
          {[
            {
              name: "St. Xavier's School",
              feedback:
                "The Instant ID Card Print feature has saved us countless hours. Brilliant!",
            },
            {
              name: "Springfield Academy",
              feedback:
                "Managing attendance and exams has never been this easy. Highly recommended!",
            },
            {
              name: "Bright Future School",
              feedback:
                "Parents love the transparency. Fee management is a breeze now.",
            },
            {
              name: "Green Valley International",
              feedback:
                "Very user-friendly. Our teachers and staff adapted quickly.",
            },
          ].map((f, idx) => (
            <div
              key={idx}
              className="card bg-white shadow-md p-6 m-4 w-80 text-center"
            >
              <p className="text-gray-600 italic">"{f.feedback}"</p>
              <h4 className="mt-4 font-semibold text-blue-600">{f.name}</h4>
            </div>
          ))}
        </Marquee>
      </section>

      {/* Final CTA */}
      <section className="hero bg-gradient-to-r from-indigo-600 to-blue-600 py-16 text-white">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">
              Ready to Simplify Your School Management?
            </h2>
            <p className="py-4 text-gray-200">
              Experience the future of school administration with our all-in-one
              solution.
            </p>
            <button className="btn btn-white text-blue-600 font-semibold px-8">
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
