import React from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "What services does your company provide?",
      a: "We specialize in custom software development, mobile app solutions, cloud integration, and IT consulting tailored for diverse industries.",
    },
    {
      q: "How long does it take to build a project?",
      a: "Project timelines vary depending on complexity. A typical MVP can take 6–10 weeks, while larger enterprise solutions may take several months.",
    },
    {
      q: "Do you offer post-launch support?",
      a: "Yes, we provide continuous support, maintenance, and updates to ensure your product stays secure and up-to-date.",
    },
    {
      q: "Can I request changes during development?",
      a: "Absolutely! We follow agile methodology, allowing flexibility to incorporate changes based on your feedback during development.",
    },
    {
      q: "What technologies do you use?",
      a: "We work with modern tech stacks including React, Node.js, Python, AI/ML, and cloud platforms such as AWS, Azure, and GCP.",
    },
    {
      q: "How do I get a cost estimate for my project?",
      a: "Simply contact us with your requirements, and our team will analyze your needs and provide a detailed project proposal with cost breakdown.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50">
      <div className="w-[85%] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h6 className="uppercase tracking-wide text-blue-600 font-semibold">
            FAQs
          </h6>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Here are some of the most common questions our clients ask us. If
            you don’t find what you’re looking for, feel free to reach out.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="collapse collapse-arrow border border-gray-200 bg-white rounded-lg shadow-sm"
            >
              <input type="checkbox" />
              <div className="collapse-title font-semibold text-gray-800 text-lg">
                {faq.q}
              </div>
              <div className="collapse-content text-sm text-gray-600 leading-relaxed">
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
