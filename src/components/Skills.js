import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
  { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-500" },
  { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
  { name: "React", icon: <FaReact />, color: "text-cyan-400" },
  { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
  { name: "MongoDB", icon: <SiMongodb />, color: "text-green-600" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-sky-400" },
  { name: "Git", icon: <FaGitAlt />, color: "text-red-500" },
  { name: "GitHub", icon: <FaGithub />, color: "text-gray-800 dark:text-white" },
];

export default function Skills() {
  return (
    <section className="py-24 bg-gradient-to-b from-indigo-50 to-white dark:from-black dark:to-gray-900">
      <h2 className="text-4xl font-extrabold text-center mb-16">
        My <span className="text-indigo-600">Skills</span>
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 px-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.15, rotate: 3 }}
            className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white/70 dark:bg-white/10 backdrop-blur-xl shadow-xl border border-white/20 cursor-pointer"
          >
            <div className={`text-6xl ${skill.color}`}>
              {skill.icon}
            </div>
            <p className="mt-4 font-semibold text-lg">
              {skill.name}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
