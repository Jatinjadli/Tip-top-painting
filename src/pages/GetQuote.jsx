import { useState } from "react";
import { motion } from "framer-motion";
import { Home, Paintbrush, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function GetQuote() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    quoteType: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Quote Request:", formData);
    setSubmitted(true);

    // Reset form after submission
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      quoteType: "",
      details: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl"
      >
        {submitted ? (
          <div className="text-center">
            <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Request Submitted!</h2>
            <p className="text-gray-600 mt-2">
              Thank you! Our team will contact you shortly with your free quotes.
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-6">
              Get Your Free Painting Quote 🎨
            </h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="flex items-center border rounded-lg p-2">
                <Paintbrush className="text-indigo-600 mr-2" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full outline-none"
                />
              </div>

              {/* Phone */}
              <div className="flex items-center border rounded-lg p-2">
                <Phone className="text-indigo-600 mr-2" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full outline-none"
                />
              </div>

              {/* Email */}
              <div className="flex items-center border rounded-lg p-2">
                <Mail className="text-indigo-600 mr-2" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full outline-none"
                />
              </div>

              {/* Address */}
              <div className="flex items-center border rounded-lg p-2">
                <MapPin className="text-indigo-600 mr-2" />
                <input
                  type="text"
                  name="address"
                  placeholder="Property Address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full outline-none"
                />
              </div>

              {/* Quote Type */}
              <div className="border rounded-lg p-3">
                <label className="font-semibold text-gray-700 mb-2 block">
                  Select Quote Type:
                </label>
                <select
                  name="quoteType"
                  value={formData.quoteType}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">-- Choose an Option --</option>
                  <option value="Interior Painting">Interior Painting</option>
                  <option value="Exterior Painting">Exterior Painting</option>
                  <option value="Full House Renovation">Full House Renovation</option>
                  <option value="Custom Project">Custom Project</option>
                </select>
              </div>

              {/* Details */}
              <textarea
                name="details"
                placeholder="Tell us more about your project..."
                value={formData.details}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg h-24"
              />

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Request Quote
              </button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}
