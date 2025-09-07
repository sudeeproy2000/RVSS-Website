import { motion } from "framer-motion";
import {
  Phone,
  Wrench,
  Clock,
  Users,
  Settings,
  MessageCircle,
} from "lucide-react";

export default function Support() {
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
          Service & Support
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          At RVSS, we believe in building trust with exceptional service. With
          years of expertise and a customer-first approach, we ensure our
          clients receive reliable support, timely service, and continuous
          guidance to make their journey with us seamless and memorable.
        </p>
      </motion.div>

      {/* Stats Section */}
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
          <p className="text-gray-600">Years of Experience</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-3xl font-bold text-blue-600">35,000+</h2>
          <p className="text-gray-600">Happy Clients Nationwide</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-3xl font-bold text-blue-600">50%+</h2>
          <p className="text-gray-600">Repeat Orders</p>
        </div>
      </motion.div>

      {/* Service Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {[
          {
            icon: <Phone className="w-10 h-10 text-blue-600" />,
            title: "Prompt Service Support",
            desc: "Our trained engineers are just a call away to assist you with quick and effective solutions.",
          },
          {
            icon: <Wrench className="w-10 h-10 text-green-600" />,
            title: "Professional Installation",
            desc: "We value your time and ensure systematic, timely, and high-quality installation for every product.",
          },
          {
            icon: <Users className="w-10 h-10 text-purple-600" />,
            title: "Regular Training Sessions",
            desc: "We keep our clients updated with the latest technology, empowering them through training and guidance.",
          },
          {
            icon: <Clock className="w-10 h-10 text-orange-600" />,
            title: "Minimum Resolution Time",
            desc: "Our customer-centric approach ensures fast resolution so that you enjoy uninterrupted services.",
          },
          {
            icon: <Settings className="w-10 h-10 text-red-600" />,
            title: "Genuine Spare Parts",
            desc: "We provide only genuine, company-approved parts for reliability and uninterrupted performance.",
          },
          {
            icon: <MessageCircle className="w-10 h-10 text-teal-600" />,
            title: "Customer Feedback",
            desc: "Your feedback matters to us. We actively listen and improve continuously to serve you better.",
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

      {/* AMC Section */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Annual Maintenance Contract (AMC)
        </h2>
        <p className="text-lg mb-6">
          Stay worry-free even after your warranty ends. Our AMC ensures you
          continue to receive reliable support, genuine parts, and uninterrupted
          service at affordable prices.
        </p>
      </motion.div>

      {/* Contact Section */}
      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Need Help?
        </h2>
        <p className="text-gray-600 mb-2">
          Toll Free Number:{" "}
          <span className="font-bold text-blue-600">1800-419-4398</span>
        </p>
        <p className="text-gray-600">
          Email us at{" "}
          <span className="font-bold text-blue-600">support@rvssgroup.com</span>
        </p>
      </motion.div>
    </div>
  );
}
