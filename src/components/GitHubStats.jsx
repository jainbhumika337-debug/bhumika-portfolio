import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

function GitHubStats() {
  const username = "jainbhumika337-debug";

  return (
    <section
      id="github"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16 text-cyan-400"
        >
          GitHub Statistics
        </motion.h2>

        {/* Stats + Streak */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          <motion.img
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full max-w-full rounded-2xl shadow-xl"
            src={`https://github-readme-stats-sigma-five.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true`}
            alt="GitHub Stats"
          />

          <motion.img
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full max-w-full rounded-2xl shadow-xl"
            src={`https://streak-stats.demolab.com?user=${username}&theme=tokyonight&hide_border=true`}
            alt="GitHub Streak"
          />

        </div>

        {/* Top Languages */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <img
            className="rounded-2xl shadow-xl"
            src={`https://github-readme-stats-sigma-five.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=tokyonight&hide_border=true`}
            alt="Top Languages"
          />
        </motion.div>

        {/* GitHub Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center mt-10"
        >
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold transition"
          >
            <FaGithub className="text-xl" />
            View GitHub Profile
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default GitHubStats;