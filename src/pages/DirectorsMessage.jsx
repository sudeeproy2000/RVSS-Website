import { motion } from "framer-motion";
import {
  Quote,
  Target,
  Eye,
  HeartHandshake,
  Users,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

export default function DirectorsMessage() {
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
          Director’s <span className="text-blue-600">Message</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          A note of vision, trust, and commitment from the leadership of RVSS
          Group.
        </p>
      </motion.div>

      {/* Director's Photo & Message */}
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex justify-center">
          <img
            src="https://via.placeholder.com/400x450" // Replace with Director’s photo
            alt="Director"
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Message from the Director
          </h2>
          <p className="text-gray-600 mb-4">
            At RVSS Group, we believe in building not just businesses, but
            relationships rooted in trust and excellence. Over the years, our
            journey has been driven by a passion to innovate, to support our
            partners, and to serve our communities with integrity.
          </p>
          <p className="text-gray-600 mb-4">
            Our strength lies in our people, our vision, and our commitment to
            delivering value in every project we take up. As we move forward,
            our mission is to embrace new challenges with confidence, and to
            continue creating opportunities that benefit society at large.
          </p>
          <p className="text-gray-700 font-semibold">
            – [Director’s Name], Director, RVSS Group
          </p>
        </div>
      </motion.div>

      {/* Vision & Mission */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
          <Eye className="w-10 h-10 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Our Vision
          </h3>
          <p className="text-gray-600">
            To be a trusted leader in every sector we serve, setting standards
            of excellence and inspiring innovation across industries.
          </p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
          <Target className="w-10 h-10 text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Our Mission
          </h3>
          <p className="text-gray-600">
            To deliver sustainable growth through innovation, teamwork, and
            integrity, ensuring success for our clients, partners, and
            communities.
          </p>
        </div>
      </motion.div>

      {/* Core Values */}
      <motion.div
        className="mb-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: <HeartHandshake className="w-8 h-8 text-blue-600" />,
              title: "Integrity",
              desc: "We maintain the highest standards of honesty and fairness in all that we do.",
            },
            {
              icon: <Users className="w-8 h-8 text-purple-600" />,
              title: "Collaboration",
              desc: "We believe teamwork and partnerships are essential for long-term success.",
            },
            {
              icon: <Lightbulb className="w-8 h-8 text-yellow-500" />,
              title: "Innovation",
              desc: "We embrace creativity and new ideas to shape the future of our industries.",
            },
            {
              icon: <ShieldCheck className="w-8 h-8 text-green-600" />,
              title: "Excellence",
              desc: "We are committed to delivering quality and exceeding expectations.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Closing Note */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <Quote className="w-10 h-10 mx-auto mb-4 opacity-80" />
        <p className="text-lg mb-4">
          “At RVSS Group, our vision extends beyond profits. We aim to create a
          legacy of trust, innovation, and positive impact for generations to
          come.”
        </p>
        <h4 className="font-semibold text-xl">[Director’s Name]</h4>
        <p className="opacity-90">Director, RVSS Group</p>
      </motion.div>
    </div>
  );
}
