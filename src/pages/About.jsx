import { Paintbrush, CheckCircle, Users, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <section className="bg-gray-50">

      {/* Hero Section with Gradient Background */}
      <div className="relative bg-gradient-to-r from-indigo-800 via-purple-700 to-pink-600 text-white py-28">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Paintbrush className="mx-auto w-12 h-12 mb-4 text-yellow-400" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              About <span className="text-yellow-400">Tip-Top Paintings</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mt-2 max-w-2xl mx-auto text-gray-200">
              We transform spaces with color, creativity, and precision. Excellence in every stroke.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Structured Info Sections with Gradient Cards */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          className="bg-gradient-to-br from-indigo-400 via-indigo-300 to-indigo-200 text-white rounded-3xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <CheckCircle className="w-10 h-10 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Our Story</h3>
          <p className="text-center">
            Started with a vision to bring life to homes and offices, Tip-Top Paintings is built on passion, skill, and dedication to color excellence.
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-pink-400 via-pink-300 to-pink-200 text-white rounded-3xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Star className="w-10 h-10 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Our Mission</h3>
          <p className="text-center">
            Deliver precise, lasting, and beautiful painting solutions that exceed expectations and brighten every space.
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-green-400 via-green-300 to-green-200 text-white rounded-3xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Users className="w-10 h-10 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Our Vision</h3>
          <p className="text-center">
            To be recognized as the most trusted, creative, and innovative painting service delivering unparalleled quality.
          </p>
        </motion.div>
      </div>

      {/* Values Section with Gradient Motion Cards */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-gradient-to-br from-indigo-500 via-purple-400 to-pink-400 rounded-3xl p-8 text-white shadow-xl hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <CheckCircle className="w-10 h-10 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Quality Work</h3>
            <p className="text-center text-sm">
              Precision, professional tools, and high-quality paints ensure flawless results every time.
            </p>
          </motion.div>
          <motion.div
            className="bg-gradient-to-br from-pink-500 via-yellow-400 to-orange-400 rounded-3xl p-8 text-white shadow-xl hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Star className="w-10 h-10 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Trusted Experts</h3>
            <p className="text-center text-sm">
              Experienced professionals committed to making every project a masterpiece.
            </p>
          </motion.div>
          <motion.div
            className="bg-gradient-to-br from-green-500 via-teal-400 to-cyan-400 rounded-3xl p-8 text-white shadow-xl hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Users className="w-10 h-10 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Client Satisfaction</h3>
            <p className="text-center text-sm">
              Your vision comes first. We ensure complete satisfaction on every project.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-indigo-800 via-purple-700 to-pink-600 text-white py-16 text-center">
        <motion.h3
          className="text-2xl md:text-3xl font-bold mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ready to transform your space?
        </motion.h3>
        <Link
          to="/contact"
          className="inline-block bg-yellow-400 text-indigo-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition"
        >
          Request an Estimate
        </Link>
      </div>
    </section>
  );
}
