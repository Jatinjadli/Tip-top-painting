import { Facebook, Instagram, Twitter, Paintbrush, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white relative">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Paintbrush className="text-yellow-400 w-7 h-7" />
            <h2 className="text-2xl font-bold">Tip-Top Paintings</h2>
          </div>
          <p className="text-gray-200 text-sm">
            Bringing colors to life — premium house painting services with a shine that lasts.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link to="/services" className="hover:text-yellow-300 transition">Services</Link></li>
            <li><Link to="/about" className="hover:text-yellow-300 transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li className="flex items-center gap-2"><Phone size={18} /> 647-325-6005</li>
            <li className="flex items-center gap-2"><Phone size={18} /> 343-988-0003</li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> 
              <a href="mailto:amritdosanjh1995@gmail.com" className="hover:text-yellow-300 transition">
                amritdosanjh1995@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2"><MapPin size={18} /> Owner: Amrit Dosanjh</li>
          </ul>
        </div>

        {/* Social & CTA */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow & Connect</h3>
          <div className="flex gap-4 mb-4">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="bg-white/10 hover:bg-yellow-400 hover:text-indigo-900 p-2 rounded-full transition"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
          <Link
            to="/contact"
            className="inline-block bg-yellow-400 text-indigo-900 font-semibold px-5 py-2 rounded-lg shadow-lg hover:shadow-xl transition"
          >
            Request an Estimate
          </Link>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="bg-black/30 text-center py-4 text-sm border-t border-white/20">
        © {new Date().getFullYear()} Tip-Top Paintings. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
