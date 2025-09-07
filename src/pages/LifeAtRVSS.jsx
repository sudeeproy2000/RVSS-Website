"use client";
import { motion } from "framer-motion";

export default function LifeAtRVSS() {
  return (
    <div className="bg-base-100 text-base-content">
      {/* Hero Section */}
      <section className="hero min-h-[60vh] bg-gradient-to-r from-indigo-600 to-blue-700 text-white">
        <div className="hero-content flex-col text-center">
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Life at RVSS
          </motion.h1>
          <motion.p
            className="max-w-2xl text-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            At RVSS, we believe in building not just products, but people.
            Innovation, collaboration, and growth are at the heart of everything
            we do.
          </motion.p>
        </div>
      </section>

      {/* Culture Section */}
      <section className="px-6 lg:px-20 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">Our Culture</h2>
            <p className="mb-4">
              We are a team of passionate innovators who thrive in a culture of
              openness and collaboration. At RVSS, every voice matters, and we
              encourage creativity, curiosity, and continuous learning.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Inclusive and diverse workplace</li>
              <li>Focus on employee well-being and growth</li>
              <li>Encouragement for innovation and new ideas</li>
            </ul>
          </motion.div>
          <motion.img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Team Collaboration"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </section>

      {/* Work Environment Section */}
      <section className="bg-base-200 px-6 lg:px-20 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7"
            alt="Office Environment"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">Work Environment</h2>
            <p>
              Our modern workspaces are designed to inspire creativity and
              collaboration. From open work areas to dedicated focus zones, we
              provide an environment where innovation thrives.
            </p>
            <p className="mt-4">
              Hybrid work flexibility ensures that our team members can maintain
              a healthy work-life balance while delivering exceptional results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks Section */}
      <section className="px-6 lg:px-20 py-12">
        <motion.h2
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Why People Love Working Here
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Career Growth",
              desc: "Opportunities for learning and leadership at every stage.",
              icon: "🚀",
            },
            {
              title: "Work-Life Balance",
              desc: "Flexible schedules and hybrid work options.",
              icon: "🌱",
            },
            {
              title: "Team Spirit",
              desc: "We celebrate wins together and learn from challenges.",
              icon: "🤝",
            },
            {
              title: "Cutting-edge Projects",
              desc: "Work on impactful projects that drive change.",
              icon: "💡",
            },
            {
              title: "Rewards & Recognition",
              desc: "Appreciation for every effort and achievement.",
              icon: "🏆",
            },
            {
              title: "Fun @ Work",
              desc: "Events, outings, and celebrations all year round.",
              icon: "🎉",
            },
          ].map((perk, idx) => (
            <motion.div
              key={idx}
              className="card bg-base-100 shadow-xl p-6 text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
            >
              <div className="text-4xl mb-3">{perk.icon}</div>
              <h3 className="font-bold text-lg mb-2">{perk.title}</h3>
              <p>{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Media Section */}
      <section className="bg-base-200 px-6 lg:px-20 py-12">
        <motion.h2
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Glimpses of RVSS
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          <motion.img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Team Outing"
            className="rounded-2xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            alt="Workshops"
            className="rounded-2xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
            alt="Celebrations"
            className="rounded-2xl shadow-lg"
            whileHover={{ scale: 1.05 }}
          />
        </div>
      </section>
    </div>
  );
}
