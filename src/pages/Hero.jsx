import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import color from "../assets/images/color-image.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-start bg-cover bg-center"
      style={{ backgroundImage: `url(${color})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl ml-6 md:ml-16 text-left text-white pb-12">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-xl"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          Brighten Your{" "}
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Home
          </span>{" "}
          <br />
          with{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Tip-Top Paintings
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-xl drop-shadow-md"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Premium painting services to bring life and shine to your walls.
          Trusted, affordable, and long-lasting.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={() => navigate("/get-quote")}
          className="mt-8 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 transition-all duration-300 text-indigo-900 font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-2xl"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Get a Free Quote <ArrowRight size={20} />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
