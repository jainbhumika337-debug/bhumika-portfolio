import studygenie from "../assets/project-images/studygenie.png";
import salaryprediction from "../assets/project-images/salaryprediction.png";

export const personalInfo = {
  name: "Bhumika",
  role: "Frontend Developer",
  subtitle: "Aspiring Data Analyst",
  email: "jainbhumika337@gmail.com",
  phone: "+91 7988311207",
  location: "Safidon (Jind), Haryana",

  github: "https://github.com/jainbhumika337-debug",

  linkedin:
    "https://www.linkedin.com/in/bhumika-jain-9311b6371",

  resume: "/Bhumika_Resume.pdf",
};

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Figma",
  "UI/UX",
  "Python",
  "C",
];

export const projects = [
  {
    title: "Study Genie AI",
    description:
      "AI-powered learning platform with notes generation, quizzes, PDF chat and authentication.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "AI",
    ],
    live: "https://study-genie-ai-hz3g.vercel.app/",
    github:
      "https://github.com/jainbhumika337-debug/StudyGenieAI",
      image: studygenie,
  },

  {
    title: "Employee Salary Prediction",
    description:
      "Machine Learning based salary prediction web application.",
    tech: [
      "Python",
      "Machine Learning",
      "HTML",
      "CSS",
    ],
    live:
      "https://employee-salary-prediction-jn3i.onrender.com/predict",
    github:
      "https://github.com/jainbhumika337-debug",
      image: salaryprediction,
  },
];