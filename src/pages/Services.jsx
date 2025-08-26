import { Brush, PaintBucket, Home, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Brush size={50} className="text-indigo-600" />,
    title: "Interior Painting",
    desc: "Smooth finishes that transform your interiors into elegant, timeless spaces.",
    gradient: "from-indigo-400/20 to-indigo-200/40",
  },
  {
    icon: <PaintBucket size={50} className="text-pink-600" />,
    title: "Exterior Painting",
    desc: "Weather-resistant paints that blend durability with curb appeal.",
    gradient: "from-pink-400/20 to-pink-200/40",
  },
  {
    icon: <Home size={50} className="text-green-600" />,
    title: "Residential Painting",
    desc: "Premium painting solutions that bring warmth and vibrance to your home.",
    gradient: "from-green-400/20 to-green-200/40",
  },
  {
    icon: <Building2 size={50} className="text-orange-600" />,
    title: "Commercial Spaces",
    desc: "Modern, professional finishes that enhance workspaces and inspire success.",
    gradient: "from-orange-400/20 to-orange-200/40",
  },
];

export default function Services() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 py-24 overflow-hidden">
      {/* Decorative Pattern Background */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')] opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center text-gray-800"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="text-indigo-600">Services</span>
        </motion.h2>
        <p className="text-center mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
          Creative painting solutions designed with precision, passion, and style.
        </p>

        {/* Services Grid */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-10 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              {/* Glowing Gradient Behind Icon */}
              <div
                className={`absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-br ${service.gradient} blur-2xl opacity-60`}
              ></div>

              <div className="relative flex justify-center mb-6">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 text-center">
                {service.title}
              </h3>
              <p className="text-gray-500 mt-3 text-center leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
