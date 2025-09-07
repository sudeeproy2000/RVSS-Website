import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Upload } from "lucide-react";
import { useState } from "react";

export default function RequestQuote() {
  const [currency, setCurrency] = useState("USD");

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-12">
      {/* Hero Section */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Request a <span className="text-blue-600">Quote</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fill in the details and we’ll get back to you with a complete
          Technical Scope of Work within the next 24 hours.
        </p>
      </motion.div>

      {/* Form Section */}
      <motion.div
        className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8 mb-16"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Company Name"
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Full Name"
            className="input input-bordered w-full"
          />
          <input
            type="email"
            placeholder="Work Email ID"
            className="input input-bordered w-full"
          />
          <input
            type="tel"
            placeholder="Phone / WhatsApp"
            className="input input-bordered w-full"
          />

          {/* Estimate with Currency */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Currency Select */}
            <select
              className="select select-bordered w-full"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="INR">INR (₹)</option>
              <option value="GBP">GBP (£)</option>
              <option value="AUD">AUD (A$)</option>
              <option value="CAD">CAD (C$)</option>
              <option value="JPY">JPY (¥)</option>
            </select>

            {/* Estimate Input */}
            <input
              type="number"
              placeholder={`Estimate Amount (${currency})`}
              className="input input-bordered w-full no-arrows"
              min="0"
              onInput={(e) => {
                if (e.target.value < 0) e.target.value = "";
              }}
            />
          </div>

          <input
            type="text"
            placeholder="Location"
            className="input input-bordered w-full md:col-span-2"
          />

          <div className="md:col-span-2">
            <textarea
              placeholder="Project Brief"
              className="textarea textarea-bordered w-full h-28"
            ></textarea>
          </div>

          {/* Services Checklist */}
          <div className="md:col-span-2">
            <p className="font-semibold text-gray-700 mb-3">Select Services</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Web Design & Development",
                "Mobile Application Development",
                "E-Commerce Solutions",
                "Dedicated Hosting",
                "Web Application Development",
                "Search Engine Optimization",
                "Digital Marketing",
                "Social Media Optimization",
                "Website Maintenance Services",
                "Content Writing Services",
                "Brand Your Business - Offline",
                "On Demand Developers",
              ].map((service, idx) => (
                <label
                  key={idx}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input type="checkbox" className="checkbox checkbox-sm" />
                  <span className="text-sm text-gray-700">{service}</span>
                </label>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div className="md:col-span-2">
            <label className="flex items-center space-x-3 border p-3 rounded-lg cursor-pointer hover:bg-gray-50">
              <Upload className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Upload File</span>
              <input type="file" className="hidden" />
            </label>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 text-center mt-4">
            <button type="submit" className="btn btn-primary px-10">
              Submit
            </button>
          </div>
        </form>
      </motion.div>

      {/* Contact Options */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center max-w-5xl mx-auto mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="bg-white p-6 shadow-md rounded-2xl">
          <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800">Call Us</h3>
          <p className="text-gray-600">+91 98765 43210</p>
        </div>
        <div className="bg-white p-6 shadow-md rounded-2xl">
          <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800">Email Us</h3>
          <p className="text-gray-600">support@rvssgroup.com</p>
        </div>
        <div className="bg-white p-6 shadow-md rounded-2xl">
          <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800">Visit Us</h3>
          <p className="text-gray-600">RVSS Tower, New Delhi, India</p>
        </div>
      </motion.div>

      {/* Trusted By Section */}
      <motion.div
        className="text-center max-w-4xl mx-auto mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Trusted by Global Enterprises
        </h2>
        <p className="text-gray-600 mb-6">
          At RVSS, we delight our customers through agile deliveries and
          simplified solutions.
        </p>
        <blockquote className="bg-white shadow-lg rounded-2xl p-6 italic text-gray-700">
          “RVSS Group has delivered expected results within the decided
          timeline. Their prompt responses and professionalism make them a
          trusted partner for our projects.”
          <footer className="mt-3 font-semibold">– EATWEGO APS, Denmark</footer>
        </blockquote>
      </motion.div>

      {/* Closing CTA */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-bold mb-3">Let’s Build Together</h2>
        <p className="mb-4">
          Share your idea with us and we’ll turn it into reality with our
          expertise and dedication.
        </p>
        <button className="btn btn-white text-blue-600 font-semibold">
          Get Started
        </button>
      </motion.div>

      {/* Extra CSS for number input arrows */}
      <style>{`
        .no-arrows::-webkit-outer-spin-button,
        .no-arrows::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-arrows[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
}
