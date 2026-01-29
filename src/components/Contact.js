import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-black text-center">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Let’s Connect</h2>
      <p className="mt-4 text-gray-700 dark:text-gray-300">You can reach me via email, social links, or send me a message directly!</p>
      <div className="mt-8 flex justify-center gap-6 text-indigo-600 dark:text-indigo-400">
        <a href="https://github.com/M-RUPAHARINI" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition">GitHub</a>
        <a href="https://www.linkedin.com/in/rupaharini-muruganandham-522243292/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition">LinkedIn</a>
        <a href="https://leetcode.com/u/RUPAHARINI_M/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition">LeetCode</a>
      </div>
      <ContactForm />
      <p className="mt-12 text-gray-500 dark:text-gray-400 text-sm">© {new Date().getFullYear()} RupaHarini</p>
    </section>
  );
}
