export default function TermsAndConditionsPage() {
  return (
    <div className="bg-base-100 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Please read these terms and conditions carefully before using our
            website, purchasing our hardware, or subscribing to our software
            solutions.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-6 py-16 space-y-12">
        {/* Introduction */}
        <div>
          <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
          <p>
            These Terms & Conditions govern your access and use of our website,
            products, and services. By using our website or purchasing from us,
            you agree to comply with and be bound by these terms.
          </p>
        </div>

        {/* Eligibility */}
        <div>
          <h2 className="text-2xl font-bold mb-4">2. Eligibility</h2>
          <p>
            You must be at least 18 years old to make purchases or use our
            services. By agreeing to these terms, you represent that you are
            legally capable of entering into binding contracts.
          </p>
        </div>

        {/* Use of Website */}
        <div>
          <h2 className="text-2xl font-bold mb-4">3. Use of Website</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>You agree not to misuse our website for unlawful purposes.</li>
            <li>
              You shall not attempt to hack, disrupt, or misuse any part of our
              systems.
            </li>
            <li>
              We reserve the right to restrict or terminate access if misuse is
              detected.
            </li>
          </ul>
        </div>

        {/* Purchases */}
        <div>
          <h2 className="text-2xl font-bold mb-4">4. Purchases & Payments</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              All purchases of hardware and software are subject to availability
              and confirmation.
            </li>
            <li>Prices are subject to change without prior notice.</li>
            <li>
              Payments must be made via authorized and secure channels only.
            </li>
          </ul>
        </div>

        {/* Refund & Return */}
        <div>
          <h2 className="text-2xl font-bold mb-4">5. Refund & Return Policy</h2>
          <p>
            Hardware products may be eligible for return within 7 days of
            purchase if unused and in original packaging. Software licenses,
            once activated, are non-refundable unless proven defective. Please
            contact our support team for assistance.
          </p>
        </div>

        {/* Software License */}
        <div>
          <h2 className="text-2xl font-bold mb-4">6. Software License</h2>
          <p>
            Our software is licensed, not sold. You are granted a
            non-transferable, limited license to use the software according to
            the terms of the End User License Agreement (EULA). You may not
            copy, distribute, or reverse-engineer our software without
            permission.
          </p>
        </div>

        {/* Warranty & Liability */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            7. Warranty & Limitation of Liability
          </h2>
          <p>
            Our hardware products come with a standard manufacturer warranty.
            Software solutions are provided “as is” without warranties of any
            kind. We are not responsible for indirect, incidental, or
            consequential damages arising from the use of our products or
            services.
          </p>
        </div>

        {/* Intellectual Property */}
        <div>
          <h2 className="text-2xl font-bold mb-4">8. Intellectual Property</h2>
          <p>
            All content, logos, trademarks, and product information on this
            website are the property of our company. You may not copy or
            reproduce without prior written consent.
          </p>
        </div>

        {/* Governing Law */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            9. Governing Law & Dispute Resolution
          </h2>
          <p>
            These Terms shall be governed by the laws of India. Any disputes
            shall be subject to the exclusive jurisdiction of the courts in
            Kolkata, West Bengal.
          </p>
        </div>

        {/* Changes to T&C */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            10. Changes to These Terms
          </h2>
          <p>
            We reserve the right to update or modify these Terms at any time.
            Changes will be posted on this page, and continued use of our
            services constitutes acceptance of the updated terms.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
          <p>
            For any questions about these Terms & Conditions, please contact us
            at:
          </p>
          <p className="mt-2">
            <strong>Email:</strong> legal@yourcompany.com <br />
            <strong>Phone:</strong> +91-98765 43210 <br />
            <strong>Address:</strong> 93/N, Mahishya Para, Khardah, Kolkata –
            700117
          </p>
        </div>
      </section>
    </div>
  );
}
