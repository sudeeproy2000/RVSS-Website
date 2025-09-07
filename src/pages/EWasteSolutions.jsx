export default function EWastePage() {
  return (
    <div className="bg-base-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-700 via-emerald-600 to-green-500 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            E-Waste Management
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            We are committed to protecting the environment and ensuring
            responsible recycling of electronic waste. Together, let’s make
            technology sustainable for future generations.
          </p>
        </div>
      </section>

      {/* Do's and Don'ts */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Do's and Don'ts for Customers
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-6 bg-green-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-4 text-green-700">
              Do's ✅
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Check product manuals for safe disposal instructions.</li>
              <li>
                Use only authorized e-waste recyclers and collection centers.
              </li>
              <li>
                Drop used electronics and batteries at official collection
                points.
              </li>
              <li>
                Disconnect batteries and protect glass surfaces before disposal.
              </li>
              <li>Contact our helpline for pick-up of bulk e-waste.</li>
            </ul>
          </div>

          <div className="p-6 bg-red-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-4 text-red-700">
              Don'ts ❌
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Do not dismantle electronic products at home.</li>
              <li>
                Do not throw e-waste in household bins or with regular garbage.
              </li>
              <li>Do not give e-waste to informal scrap dealers.</li>
              <li>
                Do not burn electronic waste or dispose of it in landfills.
              </li>
              <li>Do not mix hazardous batteries with household waste.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Recycling Partner */}
      <section className="bg-base-200 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">
            Our Recycling Partner
          </h2>
          <p className="text-center max-w-2xl mx-auto mb-6 text-gray-700">
            We have partnered with{" "}
            <span className="font-semibold">
              EcoGreen Recycling Solutions Pvt. Ltd.
            </span>
            , an authorized recycler certified by the Pollution Control Board.
            They ensure collection, safe transportation, storage, segregation,
            dismantling, and recycling of e-waste in compliance with Indian
            regulations.
          </p>
          <p className="text-center text-gray-600">
            For assistance, please contact our E-Waste Helpline:
            <span className="font-semibold text-green-700">
              {" "}
              +91-98765 43210
            </span>
          </p>
        </div>
      </section>

      {/* Collection Centers */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Authorized E-Waste Collection Centers
        </h2>
        <div className="overflow-x-auto">
          <table className="table w-full border rounded-lg">
            <thead className="bg-green-600 text-white">
              <tr>
                <th>State</th>
                <th>City</th>
                <th>Address</th>
                <th>Contact Person</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover">
                <td>West Bengal</td>
                <td>Kolkata</td>
                <td>93/N, Mahishya Para, Khardah, North 24 Parganas</td>
                <td>Mr. Roy</td>
                <td>+91-90000 12345</td>
              </tr>
              <tr className="hover">
                <td>West Bengal</td>
                <td>Kolkata</td>
                <td>49 Creek Row, Central Kolkata</td>
                <td>Ms. Sen</td>
                <td>+91-98888 54321</td>
              </tr>
              <tr className="hover">
                <td>Maharashtra</td>
                <td>Pune</td>
                <td>Office No. 12B, City Vista Kharadi</td>
                <td>Mr. Deshmukh</td>
                <td>+91-97654 32109</td>
              </tr>
              <tr className="hover">
                <td>Tamil Nadu</td>
                <td>Chennai</td>
                <td>45/4C, Tiruvallur High Road</td>
                <td>Mr. Kumar</td>
                <td>+91-98450 67890</td>
              </tr>
              <tr className="hover">
                <td>Delhi</td>
                <td>New Delhi</td>
                <td>Plot No. 101, Industrial Area, Okhla</td>
                <td>Mr. Sharma</td>
                <td>+91-98111 22222</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Closing Note */}
      <section className="bg-green-700 text-white py-12 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold mb-3">
            Together Towards a Cleaner Tomorrow 🌍
          </h3>
          <p className="max-w-2xl mx-auto">
            Let’s responsibly recycle our electronic waste and contribute to a
            sustainable environment. Small actions today will build a healthier
            tomorrow.
          </p>
        </div>
      </section>
    </div>
  );
}
