import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setUsername(user.username || "");
      setAvatar(user.avatar || "");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setSubmitting(true);

    const result = await updateProfile({ fullName, username, avatar });
    setSubmitting(false);

    if (result.success) {
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } else {
      setMessage({ type: "error", text: result.error });
    }
  };

  const initial = (user?.fullName || user?.username || "U").charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#121212] py-12 px-4 sm:px-6 lg:px-8 dark:text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-700 dark:text-purple-400 mb-2">
            Edit Your Profile
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Manage your personal information and profile picture
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e1e1e] p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col items-center mb-6">
            {avatar ? (
              <img
                src={avatar}
                alt="Avatar Preview"
                className="w-24 h-24 rounded-full object-cover border-4 border-purple-500 shadow-md mb-2"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-purple-600 text-white text-3xl font-bold flex items-center justify-center border-4 border-purple-500 shadow-md mb-2">
                {initial}
              </div>
            )}
            <p className="text-xs text-gray-400">Email: {user?.email}</p>
          </div>

          {message.text && (
            <div
              className={`mb-6 p-3 rounded-lg text-sm border ${
                message.type === "success"
                  ? "bg-green-100 dark:bg-green-900/40 border-green-400 text-green-700 dark:text-green-300"
                  : "bg-red-100 dark:bg-red-900/40 border-red-400 text-red-700 dark:text-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Avatar Image URL
              </label>
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-500 text-white font-semibold rounded-lg shadow-md transition disabled:opacity-50 mt-4"
            >
              {submitting ? "Saving changes..." : "Save Profile Changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
