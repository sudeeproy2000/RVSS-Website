import { motion } from "framer-motion";

export default function Career() {
  return (
    <div className="bg-base-100 text-base-content">
      {/* Hero Section */}
      <section className="hero min-h-[60vh] bg-gradient-to-r from-blue-700 to-indigo-600 text-white">
        <div className="hero-content text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl font-bold">Shape the Future With Us</h1>
            <p className="py-6 text-lg leading-relaxed">
              At <span className="font-bold">[Your Company]</span>, we are more
              than just a hardware company. We are innovators, creators, and
              dreamers dedicated to building digital hardware and software
              solutions that make life easier, smarter, and more connected.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-16 px-6 lg:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-center mb-12"
        >
          Why Join Us?
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Innovation First",
              desc: "Work with cutting-edge hardware and software products. Your ideas won’t just be heard – they’ll be built.",
            },
            {
              title: "Career Growth",
              desc: "Get access to mentorship, learning resources, and a culture that encourages continuous development.",
            },
            {
              title: "Work-Life Balance",
              desc: "We respect personal time with flexible policies so you can excel both professionally and personally.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="card-body text-center">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="bg-base-200 py-16 px-6 lg:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-center mb-12"
        >
          Current Opportunities
        </motion.h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              role: "Hardware Engineer",
              desc: "Design and test innovative hardware components for smart devices and IoT solutions.",
            },
            {
              role: "Software Developer",
              desc: "Build and maintain applications that integrate seamlessly with our hardware products.",
            },
            {
              role: "Technical Support Specialist",
              desc: "Provide top-notch support and help customers get the best experience from our products.",
            },
            {
              role: "Product Designer",
              desc: "Collaborate with engineers to create user-friendly designs for future-ready tech products.",
            },
          ].map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="card bg-base-100 shadow-md hover:shadow-xl transition-all"
            >
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-2">{job.role}</h3>
                <p>{job.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-6 lg:px-20 text-center bg-gradient-to-r from-indigo-600 to-blue-700 text-white">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-6"
        >
          Ready to Start Your Journey With Us?
        </motion.h2>
        <p className="max-w-2xl mx-auto mb-6 text-lg leading-relaxed">
          We’re always on the lookout for passionate and talented individuals
          who want to make an impact. Send us your CV at:
        </p>
        <p className="text-2xl font-bold underline">careers@yourcompany.com</p>
      </section>
    </div>
  );
}
