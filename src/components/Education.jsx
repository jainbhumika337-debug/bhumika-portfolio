import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    year: "2023 - 2026",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Kurukshetra University",
    detail:
      "Aggregate (1st–5th Semesters): 80.4% | 6th Semester Result Awaited",
  },
  {
    year: "2026",
    title: "Master of Computer Applications (MCA)",
    place: "Admission Process Ongoing",
    detail: "Planning to pursue MCA for advanced technical knowledge.",
  },
  {
    year: "2023",
    title: "Class XII (HBSE)",
    place: "Non-Medical",
    detail: "75%",
  },
  {
    year: "2021",
    title: "Class X (HBSE)",
    place: "HBSE",
    detail: "88.4%",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Education
        </motion.h2>

        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-5 top-0 w-1 h-full bg-blue-500"></div>

          <div className="space-y-10">

            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative flex items-start gap-8"
              >

                {/* Timeline Icon */}
                <div className="relative z-10 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                  <FaGraduationCap className="text-white text-lg" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  className="flex-1 bg-white/5 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-xl hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-500"
                >

                  <span className="inline-block bg-blue-600 px-4 py-1 rounded-full text-sm mb-4">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-bold text-cyan-400">
                    {item.title}
                  </h3>

                  {item.place && (
                    <p className="text-slate-300 mt-2">
                      {item.place}
                    </p>
                  )}

                  {item.detail && (
                    <p className="text-slate-400 mt-3 leading-7">
                      {item.detail}
                    </p>
                  )}

                </motion.div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;