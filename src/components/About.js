import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl w-full grid md:grid-cols-2 gap-10 
        bg-white/70 dark:bg-black/60 backdrop-blur-xl 
        rounded-3xl shadow-2xl p-10"
      >
        {/* Text */}
        <div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
            Rupaharini M
          </h1>

          <p className="mt-3 text-indigo-600 font-medium">
            Full Stack Developer (MERN)
          </p>

          <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed">
            I am a passionate Full Stack Developer with hands-on experience
            in building responsive and scalable web applications. 
            I enjoy transforming ideas into real-world products.
          </p>

          <a
            href="#projects"
            className="inline-block mt-8 px-8 py-3 rounded-xl 
            bg-indigo-600 text-white font-semibold 
            hover:scale-105 transition"
          >
            View My Work
          </a>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-64 h-64 rounded-2xl object-cover 
            border-4 border-indigo-600 shadow-xl"
          />
        </div>
      </motion.div>
    </section>
  );
}
