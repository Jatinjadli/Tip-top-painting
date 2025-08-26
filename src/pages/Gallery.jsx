import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// ✅ Import images from assets folder
import interior from "../assets/images/interior.jpg";
import exterior from "../assets/images/exterior.jpg";
import renovation from "../assets/images/home.jpg";
import kitchen from "../assets/images/kitchen.jpeg";
import living from "../assets/images/living.jpeg";
import office from "../assets/images/office.jpeg";
import bedroom from "../assets/images/bedroom.jpeg";
import floor from "../assets/images/floor.jpeg";
import paintBg from "../assets/images/paint-bg.jpeg";

const projects = [
  { src: interior, label: "Interior Painting", tag: "✨ Featured" },
  { src: exterior, label: "Exterior Painting", tag: "🏡 Popular" },
  { src: renovation, label: "Home Renovation", tag: "" },
  { src: kitchen, label: "Kitchen Upgrade", tag: "⭐ Trending" },
  { src: living, label: "Living Room Design", tag: "" },
  { src: office, label: "Office Painting", tag: "✨ Modern" },
  { src: bedroom, label: "Bedroom Decoration", tag: "" },
  { src: floor, label: "Flooring Renovation", tag: "🔥 Premium" },
];

const Gallery = () => {
  const navigate = useNavigate();

  return (
    <section
      id="gallery"
      className="relative min-h-screen py-20 px-4 md:px-8 text-gray-900 overflow-hidden bg-gradient-to-br from-white via-gray-100 to-gray-200"
    >
      {/* Background decorative image */}
      <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-full max-w-6xl h-[80%] z-0 rounded-3xl overflow-hidden opacity-30">
        <img
          src={paintBg}
          alt="Background Texture"
          className="w-full h-full object-cover blur-sm"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-yellow-600 drop-shadow-md"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Our Project Gallery
        </motion.h2>

        {/* Gallery grid */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200 hover:shadow-xl transform transition duration-300"
              whileHover={{ scale: 1.03 }}
            >
              {project.tag && (
                <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs px-3 py-1 rounded shadow-md z-10 font-semibold">
                  {project.tag}
                </span>
              )}

              <img
                src={project.src}
                alt={project.label}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-end p-5">
                <p className="text-yellow-400 font-semibold text-lg mb-3">
                  {project.label}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/get-quote?project=${project.label}`)
                  }
                  className="bg-yellow-500 hover:bg-yellow-600 transition text-white font-semibold text-sm py-2 px-6 rounded-full shadow-md"
                >
                  Get a Free Quote
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Back Button */}
        <div className="text-center mt-16">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 border border-yellow-500 hover:bg-yellow-500 hover:text-white py-2 px-6 rounded-full transition-all duration-300 shadow-md"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
