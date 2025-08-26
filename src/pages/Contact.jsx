import { Phone, Mail, User, Building2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')] opacity-10"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-800"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact <span className="text-indigo-600">Us</span>
        </motion.h2>
        <p className="mt-3 sm:mt-4 text-center text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Reach out to <span className="font-semibold">Tip Top Painting & Renovation</span> —  
          we’d love to hear about your project.
        </p>

        {/* Layout Split: Info + Form */}
        <div className="mt-12 md:mt-16 grid gap-8 md:gap-12 md:grid-cols-2">
          
          {/* Left: Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            {/* Company */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="flex items-center gap-4">
                <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-600" />
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800">Company</h3>
                  <p className="text-gray-500 text-sm sm:text-base">Tip Top Painting & Renovation</p>
                </div>
              </div>
            </div>

            {/* Owner */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="flex items-center gap-4">
                <User className="w-8 h-8 sm:w-10 sm:h-10 text-pink-600" />
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800">Owner</h3>
                  <p className="text-gray-500 text-sm sm:text-base">Amrit Dosanjh</p>
                </div>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="text-green-600 w-5 h-5 sm:w-6 sm:h-6" />
                <a
                  href="tel:6473256005"
                  className="text-gray-700 text-sm sm:text-base font-medium hover:text-green-600 transition"
                >
                  647.325.6005
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-green-600 w-5 h-5 sm:w-6 sm:h-6" />
                <a
                  href="tel:3439880003"
                  className="text-gray-700 text-sm sm:text-base font-medium hover:text-green-600 transition"
                >
                  343.988.0003
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="flex items-center gap-3">
                <Mail className="text-indigo-600 w-5 h-5 sm:w-6 sm:h-6" />
                <a
                  href="mailto:amritdosanjh1995@gmail.com"
                  className="text-gray-700 text-sm sm:text-base font-medium hover:text-indigo-600 transition"
                >
                  amritdosanjh1995@gmail.com
                </a>
              </div>
            </div>

            {/* Call for Estimate Button */}
            <motion.a
              href="tel:6473256005"
              className="mt-6 inline-block px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition"
              animate={{ rotate: [0, -3, 3, -3, 3, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              📞 Call for Estimate
            </motion.a>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-5 sm:mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-5">
              <div>
                <label className="block text-gray-600 font-medium mb-2 text-sm sm:text-base">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-gray-600 font-medium mb-2 text-sm sm:text-base">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-gray-600 font-medium mb-2 text-sm sm:text-base">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm sm:text-base"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 sm:py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition text-sm sm:text-base"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
