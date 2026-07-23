import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaPalette,
  FaRobot,
  FaBookOpen,
  FaLightbulb,
} from "react-icons/fa";

const interests = [
  {
    title: "Learning Emerging Technologies",
    icon: <FaLaptopCode className="text-4xl text-blue-400 mb-4" />,
  },
  {
    title: "UI/UX Design",
    icon: <FaPalette className="text-4xl text-pink-400 mb-4" />,
  },
  {
    title: "Exploring AI Tools",
    icon: <FaRobot className="text-4xl text-green-400 mb-4" />,
  },
  {
    title: "Reading Tech Blogs",
    icon: <FaBookOpen className="text-4xl text-yellow-400 mb-4" />,
  },
  {
    title: "Problem Solving",
    icon: <FaLightbulb className="text-4xl text-orange-400 mb-4" />,
  },
];

function Interests() {
  return (
    <section
      id="interests"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Interests
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">

          {interests.map((interest, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center shadow-lg"
            >
              <>
  {interest.icon}

  <p className="text-lg font-medium text-white">
    {interest.title}
  </p>
</>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Interests;