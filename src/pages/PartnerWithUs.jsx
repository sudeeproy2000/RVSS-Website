import { motion } from "framer-motion";
import {
  Handshake,
  ShieldCheck,
  BarChart3,
  Users,
  Globe,
  Rocket,
  Building2,
  HeartHandshake,
  Phone,
  Mail,
} from "lucide-react";

export default function PartnerWithUs() {
  return (
    <div className="bg-gray-50 min-h-screen px-6 py-12">
      {/* Hero Section */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Partner With <span className="text-blue-600">RVSS Group</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Together, we can redefine innovation and customer satisfaction.
          Partner with RVSS Group to build long-term growth, drive impact, and
          create value for your customers with trust and expertise.
        </p>
      </motion.div>

      {/* Why Partner With Us - Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.3 } },
        }}
      >
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-3xl font-bold text-blue-600">24+</h2>
          <p className="text-gray-600">Years of Market Leadership</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-3xl font-bold text-blue-600">35,000+</h2>
          <p className="text-gray-600">Trusted Clients Across India</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-3xl font-bold text-blue-600">50%+</h2>
          <p className="text-gray-600">Repeat Partnership Rate</p>
        </div>
      </motion.div>

      {/* Partnership Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
        {[
          {
            icon: <Handshake className="w-10 h-10 text-blue-600" />,
            title: "Strong Collaboration",
            desc: "We believe in transparent, long-term partnerships with mutual growth as the foundation.",
          },
          {
            icon: <ShieldCheck className="w-10 h-10 text-green-600" />,
            title: "Trusted Reliability",
            desc: "Over two decades of industry expertise ensuring trust and commitment to excellence.",
          },
          {
            icon: <BarChart3 className="w-10 h-10 text-purple-600" />,
            title: "Sustainable Growth",
            desc: "Together, we create strategies that guarantee scalable and profitable outcomes.",
          },
          {
            icon: <Users className="w-10 h-10 text-orange-600" />,
            title: "Skilled Workforce",
            desc: "A dedicated team of professionals offering unmatched technical and business support.",
          },
          {
            icon: <Globe className="w-10 h-10 text-red-600" />,
            title: "Nationwide Presence",
            desc: "We serve diverse regions across India, ensuring local understanding with global standards.",
          },
          {
            icon: <Rocket className="w-10 h-10 text-teal-600" />,
            title: "Innovation Driven",
            desc: "Always embracing the latest technologies to empower partners and customers alike.",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            className="bg-white p-6 shadow-lg rounded-2xl hover:shadow-2xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Industries We Serve */}
      <motion.div
        className="mb-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
          Industries We Serve
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            "Education",
            "Corporate",
            "Healthcare",
            "Government",
            "Manufacturing",
            "Retail",
            "Hospitality",
            "Technology",
          ].map((industry, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
            >
              <Building2 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-gray-700 font-medium">{industry}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Commitment Section */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 text-center max-w-5xl mx-auto mb-20"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-4">Our Commitment</h2>
        <p className="text-lg">
          At RVSS Group, partnerships are not just about business — they’re
          about building a shared future. We commit to delivering innovation,
          reliability, and unwavering support to help our partners succeed in
          every venture.
        </p>
      </motion.div>

      {/* Contact CTA */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Let’s Grow Together
        </h2>
        <p className="text-gray-600 mb-2">
          Interested in partnering with us? Reach out today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-4">
          <div className="flex items-center gap-2 text-blue-600">
            <Phone className="w-5 h-5" /> <span>1800-419-4398</span>
          </div>
          <div className="flex items-center gap-2 text-blue-600">
            <Mail className="w-5 h-5" /> <span>partnerships@rvssgroup.com</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
