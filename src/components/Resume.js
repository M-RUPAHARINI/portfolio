export default function Resume() {
  return (
    <section id="resume" className="py-28 text-center">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Resume</h2>
      <a href="/resume.pdf" download className="inline-block mt-8 px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-105 transition">
        Download Resume
      </a>
    </section>
  );
}
