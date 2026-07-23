import studygenie from "../assets/project-images/studygenie.png";
import salaryprediction from "../assets/project-images/salaryprediction.png";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Study Genie AI",
    image: studygenie,
    description:
      "AI-powered learning platform for generating notes, quizzes, flashcards, PDF chat and AI assistance.",
    tech: ["React", "Node.js", "Express", "MongoDB", "AI"],
    live: "https://study-genie-ai-hz3g.vercel.app/",
    github: "https://github.com/jainbhumika337-debug/StudyGenieAI",
  },

  {
    title: "Employee Salary Prediction",
    image: salaryprediction,
    description:
      "Machine Learning application that predicts employee salaries using trained ML models.",
    tech: ["Python", "Machine Learning", "Flask", "HTML", "CSS"],
    live: "https://employee-salary-prediction-jn3i.onrender.com/predict",
    github:
      "https://github.com/jainbhumika337-debug/Employee_Salary_Prediction",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-14"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="group bg-slate-800/70 backdrop-blur-md rounded-3xl overflow-hidden border border-slate-700 shadow-2xl"
            >

              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-60 object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-blue-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-600/20 text-blue-300 border border-blue-500 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-6">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition duration-300"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition duration-300"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;