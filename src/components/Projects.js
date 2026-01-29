import { motion } from "framer-motion";

const projects = [
  {
    title: "College Event Management App",
    desc: "Full-stack MERN application to manage college events efficiently.",
    link: "https://github.com/baavana-madhesh/college_event_management"
  },
  {
    title: "College News Application",
    desc: "React-based platform for real-time college news and updates.",
    link: "https://github.com/M-RUPAHARINI/News-app"
  },
  // Add more projects here
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white">
        Projects
      </h2>

      <div className="mt-14 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.a
            key={i}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            className="block bg-white/70 dark:bg-black/60 backdrop-blur-xl 
                       rounded-3xl p-8 shadow-xl border border-white/30 
                       transition-transform cursor-pointer hover:shadow-2xl"
          >
            <h3 className="text-2xl font-semibold text-indigo-600">
              {project.title}
            </h3>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              {project.desc}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
