import { motion } from "framer-motion";
import { FaCertificate, FaAward } from "react-icons/fa";

const certificates = [
  {
    title: "Java Programming",
    issuer: "HKCL",
  },
  {
    title: "Web Development Internship",
    issuer: "EDU TANTR",
  },
  {
    title: "Data Science Using Python",
    issuer: "EISystems",
  },
  {
    title: "Artificial Intelligence Internship",
    issuer: "Edunet Foundation",
  },
  {
    title: "Cyber Security Essentials",
    issuer: "Short Term Course",
  },
  {
    title: "Desktop Publishing",
    issuer: "Short Term Course",
  },
  {
    title: "AIQrew 2025 Participation",
    issuer: "Unstop",
  },
  {
    title: "Supercharge Your Productivity with AI",
    issuer: "Professional Course",
  },
  {
    title: "National Service Scheme (NSS)",
    issuer: "Certificate",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certificates.map((certificate, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="group bg-white/5 backdrop-blur-md border border-slate-700 rounded-2xl p-8 shadow-xl hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-500"
            >

              <div className="flex items-center justify-between mb-6">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center">
                  <FaCertificate className="text-2xl text-white" />
                </div>

                <FaAward className="text-yellow-400 text-2xl group-hover:rotate-12 transition duration-500" />

              </div>

              <h3 className="text-xl font-bold text-cyan-400">
                {certificate.title}
              </h3>

              <p className="text-slate-300 mt-3">
                {certificate.issuer}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;