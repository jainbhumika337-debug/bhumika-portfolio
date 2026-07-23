import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaGraduationCap,
  FaCertificate,
  FaCode,
} from "react-icons/fa";

function About() {
  const stats = [
    {
      icon: <FaLaptopCode className="text-4xl text-cyan-400" />,
      value: "2+",
      title: "Live Projects",
    },
    {
      icon: <FaCode className="text-4xl text-green-400" />,
      value: "3",
      title: "Internships",
    },
    {
      icon: <FaCertificate className="text-4xl text-yellow-400" />,
      value: "8+",
      title: "Certificates",
    },
    {
      icon: <FaGraduationCap className="text-4xl text-pink-400" />,
      value: "80.4%",
      title: "BCA Aggregate",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              Frontend Developer & Aspiring Data Analyst
            </h3>

            <p className="text-slate-300 leading-9 text-lg">
              I'm <span className="text-cyan-400 font-semibold">Bhumika</span>,
              a BCA graduate from Kurukshetra University with a strong passion
              for Frontend Development, Artificial Intelligence, and Data
              Analytics.
            </p>

            <p className="text-slate-300 leading-9 text-lg mt-6">
              I enjoy creating responsive and user-friendly web applications
              using React.js while continuously improving my skills through
              real-world projects, internships, and certifications.
            </p>

            <p className="text-slate-300 leading-9 text-lg mt-6">
              My goal is to build impactful digital products and grow as a
              Full Stack Developer and Data Analyst.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="bg-white/5 backdrop-blur-md border border-slate-700 rounded-2xl p-8 text-center shadow-xl hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-500"
              >
                <div className="flex justify-center mb-5">
                  {item.icon}
                </div>

                <h4 className="text-3xl font-bold text-blue-400">
                  {item.value}
                </h4>

                <p className="text-slate-300 mt-3">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;