import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

export default function App() {
  return (
    <>
      <Background />
      <Navbar />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}>
          <About />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}>
          <Skills />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}>
          <Projects />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}>
          <Resume />
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}>
          <Contact />
        </motion.div>
      </motion.div>
    </>
  );
}
