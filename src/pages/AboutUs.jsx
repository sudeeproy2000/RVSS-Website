export default function AboutUs() {
  const reasons = [
    {
      title: "All-Round, In-House Manufacturing",
      icon: "🏭",
    },
    {
      title: "Wide Variety of Products",
      icon: "📦",
    },
    {
      title: "Superior Quality Standards",
      icon: "⭐",
    },
    {
      title: "Timely Delivery",
      icon: "⏱️",
    },
    {
      title: "Affordable Pricing",
      icon: "💰",
    },
    {
      title: "Trusted by 1000+ Clients",
      icon: "🤝",
    },
  ];
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-800 text-white py-16">
        <div className="container mx-auto flex flex-col lg:flex-row items-center px-6 lg:px-12">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              About <span className="text-blue-400">Our Company</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300">
              We are a leading provider of innovative digital hardware
              solutions, delivering technology that powers businesses,
              institutions, and industries worldwide.
            </p>
          </div>
          {/* Image */}
          <div className="flex-1 mt-10 lg:mt-0">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
              alt="Hardware Company"
              className="w-80 mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="card bg-base-100 shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To provide high-quality, reliable, and future-ready digital
              hardware products that enable our customers to stay ahead in an
              ever-evolving technology landscape.
            </p>
          </div>
          <div className="card bg-base-100 shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted global brand in digital hardware solutions,
              recognized for our innovation, integrity, and customer-first
              approach.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-blue-50">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-white shadow-md p-6 hover:shadow-lg transition">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
                alt="Innovation"
                className="w-16 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-600">
                Innovation
              </h3>
              <p className="text-gray-600 mt-2">
                We constantly push the boundaries of technology to deliver
                cutting-edge solutions.
              </p>
            </div>
            <div className="card bg-white shadow-md p-6 hover:shadow-lg transition">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1828/1828640.png"
                alt="Reliability"
                className="w-16 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-600">
                Reliability
              </h3>
              <p className="text-gray-600 mt-2">
                Our products are built with precision and tested for long-term
                performance.
              </p>
            </div>
            <div className="card bg-white shadow-md p-6 hover:shadow-lg transition">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1828/1828678.png"
                alt="Customer Focus"
                className="w-16 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-blue-600">
                Customer Focus
              </h3>
              <p className="text-gray-600 mt-2">
                We design and deliver solutions that prioritize customer needs
                and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 container mx-auto px-6 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
          Meet Our Leadership Team
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="card bg-base-100 shadow-md p-6 text-center">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="CEO"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">Rahul Sharma</h3>
            <p className="text-blue-600">Founder & CEO</p>
          </div>
          <div className="card bg-base-100 shadow-md p-6 text-center">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="CTO"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">Priya Mehta</h3>
            <p className="text-blue-600">Chief Technology Officer</p>
          </div>
          <div className="card bg-base-100 shadow-md p-6 text-center">
            <img
              src="https://randomuser.me/api/portraits/men/65.jpg"
              alt="COO"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">Ankit Verma</h3>
            <p className="text-blue-600">Chief Operating Officer</p>
          </div>
        </div>
      </section>

      {/* Why to choose us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Reasons to <span className="text-blue-600">Choose Us</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {reason.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Partner with Us?
        </h2>
        <p className="mt-4 text-lg text-gray-200">
          Let’s innovate together and build the future of digital hardware
          solutions.
        </p>
        <button className="btn btn-white text-blue-700 font-semibold mt-6">
          Contact Us
        </button>
      </section>
    </div>
  );
}
