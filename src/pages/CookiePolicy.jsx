export default function CookiePolicy() {
  return (
    <div className="bg-base-100 text-base-content">
      {/* Hero Section */}
      <section className="hero min-h-[40vh] bg-gradient-to-r from-blue-700 to-indigo-600 text-white">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
            <p className="text-lg">
              Learn how we use cookies and similar technologies to improve your
              browsing experience, personalize content, and analyze traffic.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-6 lg:px-20 py-12 space-y-8 max-w-5xl mx-auto">
        {/* Intro */}
        <div>
          <h2 className="text-2xl font-bold mb-2">What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a
            website. They help us remember your preferences, improve website
            performance, and provide a personalized experience.
          </p>
        </div>

        {/* How We Use Cookies */}
        <div>
          <h2 className="text-2xl font-bold mb-2">How We Use Cookies</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Essential Cookies:</strong> Required for the website to
              function properly (e.g., login, cart, and security features).
            </li>
            <li>
              <strong>Analytics Cookies:</strong> Help us understand how users
              interact with our site so we can improve usability.
            </li>
            <li>
              <strong>Functional Cookies:</strong> Remember your preferences,
              such as language and display settings.
            </li>
            <li>
              <strong>Advertising Cookies:</strong> Used to deliver relevant ads
              and measure their effectiveness.
            </li>
          </ul>
        </div>

        {/* Managing Cookies */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Managing Cookies</h2>
          <p>
            You can control and manage cookies through your browser settings.
            Most browsers allow you to refuse or delete cookies. However,
            disabling certain cookies may affect the functionality of our
            website.
          </p>
        </div>

        {/* Third Party Cookies */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Third-Party Cookies</h2>
          <p>
            Some cookies may be placed by trusted third-party services that
            provide analytics, advertising, or embedded content. These cookies
            are subject to the respective privacy policies of these providers.
          </p>
        </div>

        {/* Updates */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to reflect
            changes in technology, law, or our practices. Please review this
            page periodically for the latest information.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
          <p>
            If you have any questions about our Cookie Policy, please contact us
            at:{" "}
            <span className="font-semibold underline text-blue-600">
              support@yourcompany.com
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
