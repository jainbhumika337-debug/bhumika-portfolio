import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";

function Contact() {
  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_c75b5g8",
      "template_mo8rc1d",
      form.current,
      "u3yQr8UyxYkcKVnly"
    )
    .then(() => {
      alert("Message sent successfully!");
      form.current.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message.");
    });
};
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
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
          Contact Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-xl"
          >

            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              Let's Connect 👋
            </h3>

            <p className="text-slate-300 leading-8 mb-8">
              I'm always interested in discussing new opportunities,
              internships, collaborations, and exciting projects.
              Feel free to reach out anytime.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-5">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <span>{personalInfo.email}</span>
              </div>

              <div className="flex items-center gap-5">
                <FaPhone className="text-cyan-400 text-2xl" />
                <span>{personalInfo.phone}</span>
              </div>

              <div className="flex items-center gap-5">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <span>{personalInfo.location}</span>
              </div>

            </div>

            <div className="flex gap-5 mt-10">

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition duration-300"
              >
                <FaGithub className="text-2xl" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition duration-300"
              >
                <FaLinkedin className="text-2xl" />
              </a>

            </div>

          </motion.div>

          {/* Right Side */}
          <motion.form
  ref={form}
  onSubmit={sendEmail}
  initial={{ opacity: 0, x: 80 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="bg-white/5 backdrop-blur-md border border-slate-700 rounded-3xl p-8 shadow-xl space-y-6"
>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
    className="w-full bg-slate-800 rounded-xl px-5 py-4 outline-none focus:border border-cyan-400"
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
    className="w-full bg-slate-800 rounded-xl px-5 py-4 outline-none focus:border border-cyan-400"
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
    required
    className="w-full bg-slate-800 rounded-xl px-5 py-4 outline-none focus:border border-cyan-400"
  />

  <textarea
    rows="6"
    name="message"
    placeholder="Your Message"
    required
    className="w-full bg-slate-800 rounded-xl px-5 py-4 outline-none resize-none focus:border border-cyan-400"
  ></textarea>

  <button
    type="submit"
    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:scale-105 transition duration-300"
  >
    <FaPaperPlane />
    Send Message
  </button>

</motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;