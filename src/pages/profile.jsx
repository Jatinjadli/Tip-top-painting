import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Edit2, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const getUser = () => JSON.parse(localStorage.getItem("loggedInUser")) || null;

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getUser());
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = () => {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    setEditing(false);
    alert("Profile updated successfully!");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden flex flex-col md:flex-row"
      >
        <div className="bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 p-8 flex flex-col items-center justify-between md:w-1/3 text-white">
          <img
            src={
              user.avatar || "https://www.w3schools.com/howto/img_avatar.png"
            }
            alt="avatar"
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
          <h2 className="text-2xl font-bold mt-4">{user.name}</h2>
          <p className="text-sm opacity-90">{user.email}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full font-semibold transition"
          >
            <ArrowLeft size={18} /> Back to Home
          </button>
        </div>

        <div className="flex-1 p-10 md:p-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Profile Details
            </h2>
            <button
              onClick={() => (editing ? handleSave() : setEditing(true))}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition"
            >
              <Edit2 size={18} /> {editing ? "Save" : "Edit"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="text-gray-600 mb-1 block">Full Name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                disabled={!editing}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none ${
                  editing
                    ? "border-indigo-400 focus:ring-2 focus:ring-indigo-300"
                    : "border-gray-200 bg-gray-100"
                }`}
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-600 mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                disabled={!editing}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none ${
                  editing
                    ? "border-indigo-400 focus:ring-2 focus:ring-indigo-300"
                    : "border-gray-200 bg-gray-100"
                }`}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-gray-600 mb-1 block">Phone</label>
              <input
                type="text"
                name="phone"
                value={user.phone || ""}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter phone number"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none ${
                  editing
                    ? "border-indigo-400 focus:ring-2 focus:ring-indigo-300"
                    : "border-gray-200 bg-gray-100"
                }`}
              />
            </div>

            {/* Address */}
            <div>
              <label className="text-gray-600 mb-1 block">Address</label>
              <input
                type="text"
                name="address"
                value={user.address || ""}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Enter address"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none ${
                  editing
                    ? "border-indigo-400 focus:ring-2 focus:ring-indigo-300"
                    : "border-gray-200 bg-gray-100"
                }`}
              />
            </div>

            {/* Additional Info */}
            <div className="md:col-span-2">
              <label className="text-gray-600 mb-1 block">Bio</label>
              <textarea
                name="bio"
                value={user.bio || ""}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Write something about yourself..."
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none resize-none h-24 ${
                  editing
                    ? "border-indigo-400 focus:ring-2 focus:ring-indigo-300"
                    : "border-gray-200 bg-gray-100"
                }`}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
