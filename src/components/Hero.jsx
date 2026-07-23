import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import bhumika from "../assets/bhumika.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-5">
            {personalInfo.name}
          </h1>

          <TypeAnimation
            sequence={[
              personalInfo.role,
              2000,
              personalInfo.subtitle,
              2000,
              "React Developer",
              2000,
            ]}
            wrapper="h2"
            speed={40}
            repeat={Infinity}
            className="text-3xl text-gray-300 font-semibold"
          />

          <p className="mt-8 text-gray-400 leading-8">
            Passionate about building responsive web applications,
            solving real-world problems, and exploring Artificial Intelligence,
            Machine Learning, and Data Analytics.
          </p>

          <div className="mt-10 flex gap-5">
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl transition"
            >
              View Projects
            </a>

            <a
              href={personalInfo.resume}
              download
              className="border border-blue-400 hover:bg-blue-600 px-7 py-3 rounded-xl transition"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
    
  {/* Glowing Circle */}
  <div className="relative w-[420px] h-[420px] rounded-full overflow-hidden border-[8px] border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.5)]">

  <img
    src={bhumika}
    alt="Bhumika"
    className="w-full h-full object-cover object-[center_15%] scale-110 hover:scale-115 transition-all duration-500"
  />

</div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;