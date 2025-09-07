import React from "react";

export default function StillHaveQuestions() {
  return (
    <section className="hero bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50 py-20">
      <div className="hero-content flex-col lg:flex-row-reverse gap-12">
        {/* Left text block */}
        <div className="text-center lg:text-left max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Still Have More Questions?
          </h1>
          <p className="py-6 text-gray-600 leading-relaxed">
            We’d love to hear from you! Whether you have inquiries about our
            services, partnership opportunities, or anything else, our team is
            ready to answer all your questions.
          </p>
        </div>

        {/* Contact form */}
        <div className="card bg-white w-full max-w-md shrink-0 shadow-xl border border-gray-200">
          <div className="card-body">
            <fieldset className="fieldset space-y-4">
              <label className="label font-medium">Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Enter your name"
              />

              <label className="label font-medium">Email</label>
              <input
                type="email"
                className="input input-bordered w-full"
                placeholder="Enter your email"
              />

              <label className="label font-medium">Message</label>
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Write your message..."
                rows="4"
              ></textarea>

              <button className="btn btn-neutral w-full mt-4">
                Send Message
              </button>
            </fieldset>
          </div>
        </div>
      </div>
    </section>
  );
}
