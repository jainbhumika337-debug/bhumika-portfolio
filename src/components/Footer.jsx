import {
  FaGithub,
  FaLinkedin,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-slate-950 text-white border-t border-slate-800">

      {/* Gradient Line */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"></div>

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          {/* Left */}
          <div>

            <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {personalInfo.name}
            </h2>

            <p className="text-slate-400 mt-3">
              Frontend Developer • Aspiring Data Analyst
            </p>

            <p className="text-slate-500 mt-2 text-sm">
              Building responsive web applications with React,
              JavaScript and modern web technologies.
            </p>

          </div>

          {/* Social Icons */}

          <div className="flex gap-5">

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition duration-300 hover:scale-110"
            >
              <FaGithub className="text-2xl" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition duration-300 hover:scale-110"
            >
              <FaLinkedin className="text-2xl" />
            </a>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-slate-500 text-center">
            © {year} {personalInfo.name}. Made with{" "}
            <FaHeart className="inline text-red-500 mx-1" />
            using React & Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center hover:scale-110 transition duration-300 shadow-lg"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;