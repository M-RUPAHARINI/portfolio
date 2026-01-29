import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur shadow"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          RupaHarini
        </h1>

        <div className="flex items-center gap-6">
          {["about", "skills", "projects", "resume", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}

          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-sm"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
