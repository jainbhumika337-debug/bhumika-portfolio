import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiFigma } from "react-icons/si";
import { motion } from "framer-motion";

const skills = [
  { name: "React", icon: <FaReact size={45} className="text-cyan-400" /> },
  { name: "JavaScript", icon: <FaJs size={45} className="text-yellow-400" /> },
  { name: "HTML", icon: <FaHtml5 size={45} className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt size={45} className="text-blue-500" /> },
  { name: "Tailwind", icon: <SiTailwindcss size={45} className="text-sky-400" /> },
  { name: "Node.js", icon: <FaNodeJs size={45} className="text-green-500" /> },
  { name: "MongoDB", icon: <SiMongodb size={45} className="text-green-400" /> },
  { name: "Git", icon: <FaGitAlt size={45} className="text-red-500" /> },
  { name: "GitHub", icon: <FaGithub size={45} /> },
  { name: "Figma", icon: <SiFigma size={45} /> },
];

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 text-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Technical Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {skills.map((skill) => (
            <motion.div
  key={skill.name}
  whileHover={{
    y: -10,
    scale: 1.06,
  }}
  transition={{ type: "spring", stiffness: 250 }}
  className="group bg-white/5 backdrop-blur-md border border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center shadow-xl hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-500"
>
              <div className="transition-transform duration-500 group-hover:scale-125">
  {skill.icon}
</div>
              <p className="mt-5 text-lg font-semibold text-slate-200 group-hover:text-blue-400 transition">
  {skill.name}
</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;