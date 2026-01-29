import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData, "YOUR_PUBLIC_KEY")
      .then(() => {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
        setLoading(false);
      }, () => {
        alert("Oops! Something went wrong.");
        setLoading(false);
      });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      className="max-w-md mx-auto mt-8 flex flex-col gap-4 bg-white/70 dark:bg-black/60 backdrop-blur-xl p-8 rounded-3xl shadow-lg"
    >
      <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-600" />
      <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows="5" required className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-600"></textarea>
      <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition transform hover:scale-105">{loading ? "Sending..." : "Send Message"}</button>
    </motion.form>
  );
}
