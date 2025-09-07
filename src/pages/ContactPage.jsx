export default function ContactPage() {
  return (
    <div className="bg-base-200 min-h-screen">
      {/* Hero Section */}
      <div className="hero min-h-[60vh] bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-800 text-white">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-extrabold drop-shadow-lg">
              Contact Our Hardware Experts
            </h1>
            <p className="py-6 text-lg text-gray-200">
              Whether you’re looking for product support, partnership
              opportunities, or general inquiries — we’re here to assist you
              with the best digital hardware solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info + Form */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-blue-800">
            Get in Touch with Us
          </h2>
          <p className="text-gray-600">
            Have questions about our products or services? Feel free to reach
            out through any of the methods below.
          </p>

          {/* Office Addresses */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg text-blue-700">
                Registered Office
              </h3>
              <p className="text-gray-700">
                93/N, Mahishya Para, Kaibarta Para, Khardah, <br />
                Kolkata, North 24 Parganas, <br />
                Pincode : 700117
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-blue-700">
                Branch Office
              </h3>
              <p className="text-gray-700">
                49 Creek Row, <br />
                Kolkata, West Bengal, <br />
                Pincode : 700014
              </p>
            </div>
          </div>

          {/* General Contact */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-800 rounded-full">
                📞
              </div>
              <p>+91 98765 43210</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-800 rounded-full">
                ✉️
              </div>
              <p>info@hardwarecompany.com</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 pt-4">
            <a className="hover:text-blue-600">🌐 Website</a>
            <a className="hover:text-blue-600">🔗 LinkedIn</a>
            <a className="hover:text-blue-600">📘 Facebook</a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card bg-base-100 shadow-xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-blue-800">
            Send Us a Message
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="input input-bordered w-full"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="input input-bordered w-full"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="input input-bordered w-full"
            />
            <textarea
              className="textarea textarea-bordered w-full"
              rows="4"
              placeholder="Your Message"
              required
            ></textarea>
            <button className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>

      {/* Google Map */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">
            Our Location
          </h2>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.42218788866!2d88.36389531500747!3d22.57264658518164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277a28f6b123%3A0x9a80bfe7c9e44b2f!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1676629975553!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
