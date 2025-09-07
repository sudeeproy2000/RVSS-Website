export default function PrivacyPolicyPage() {
  return (
    <div className="bg-base-100 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we
            collect, use, and protect your personal information when you
            interact with our website, products, and services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-6 py-16 space-y-12">
        {/* Introduction */}
        <div>
          <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
          <p>
            This Privacy Policy applies to all users of our website, customers
            purchasing our hardware products, and clients using our software
            solutions. By accessing our services, you agree to the collection
            and use of information as described in this policy.
          </p>
        </div>

        {/* Information We Collect */}
        <div>
          <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Personal Information:</strong> Name, email, phone number,
              billing and shipping address.
            </li>
            <li>
              <strong>Transaction Data:</strong> Payment details, purchase
              history, invoices.
            </li>
            <li>
              <strong>Technical Data:</strong> IP address, browser type, device
              information.
            </li>
            <li>
              <strong>Software Usage Data:</strong> User activity logs, error
              reports, license details.
            </li>
            <li>
              <strong>Cookies & Tracking:</strong> Data collected via cookies to
              improve website performance.
            </li>
          </ul>
        </div>

        {/* How We Use Information */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            3. How We Use Your Information
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>To process and deliver orders for hardware and software.</li>
            <li>To provide customer support and after-sales service.</li>
            <li>To improve product features and website functionality.</li>
            <li>To comply with legal obligations and prevent fraud.</li>
            <li>
              To send updates, newsletters, or promotional offers (if you
              opt-in).
            </li>
          </ul>
        </div>

        {/* Sharing of Information */}
        <div>
          <h2 className="text-2xl font-bold mb-4">4. Sharing of Information</h2>
          <p>
            We do not sell your personal data. However, we may share information
            with:
          </p>
          <ul className="list-disc list-inside space-y-2 mt-2">
            <li>
              Trusted third-party service providers (e.g., payment gateways,
              logistics).
            </li>
            <li>
              Legal authorities when required by law or to protect our rights.
            </li>
            <li>
              Business partners in case of mergers, acquisitions, or
              restructuring.
            </li>
          </ul>
        </div>

        {/* Data Security */}
        <div>
          <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
          <p>
            We use industry-standard security practices including encryption,
            firewalls, and secure servers to protect your information. However,
            no online transmission is 100% secure, and we cannot guarantee
            absolute protection.
          </p>
        </div>

        {/* Cookies Policy */}
        <div>
          <h2 className="text-2xl font-bold mb-4">6. Cookies Policy</h2>
          <p>
            Our website uses cookies to personalize content, analyze traffic,
            and enhance user experience. You may disable cookies in your browser
            settings, but some features of the site may not work properly.
          </p>
        </div>

        {/* User Rights */}
        <div>
          <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Access, update, or delete your personal data by contacting us.
            </li>
            <li>Opt-out of marketing communications at any time.</li>
            <li>Request information on how your data is processed.</li>
          </ul>
        </div>

        {/* Third-Party Links */}
        <div>
          <h2 className="text-2xl font-bold mb-4">8. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices of these external sites and
            encourage you to review their policies.
          </p>
        </div>

        {/* Updates */}
        <div>
          <h2 className="text-2xl font-bold mb-4">9. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated effective date.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or how your data is
            handled, you can contact us at:
          </p>
          <p className="mt-2">
            <strong>Email:</strong> support@yourcompany.com <br />
            <strong>Phone:</strong> +91-98765 43210 <br />
            <strong>Address:</strong> 93/N, Mahishya Para, Khardah, Kolkata –
            700117
          </p>
        </div>
      </section>
    </div>
  );
}
