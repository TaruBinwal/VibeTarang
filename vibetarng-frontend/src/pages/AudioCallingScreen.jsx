import { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../context/theme";
import { FaMicrophone, FaVideo, FaPhoneSlash, FaUserPlus, FaCog, FaCommentDots } from "react-icons/fa";
import { useLocation } from "react-router-dom";

export default function AudioCallingScreen({ onEndCall }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0); // in seconds

  const location = useLocation();
  const contact = location.state?.contact;

  useEffect(() => {
    // Start call timer when the screen loads
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format seconds to mm:ss
  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60).toString().padStart(2, "0");
    const seconds = (sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  if (!contact) {
    // This prevents the error and can show a helpful placeholder or loader.
    return <div>No contact data provided. (Or loading...)</div>;
  }

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center"
      style={{
        background: theme === "light"
          ? "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
          : "linear-gradient(135deg, #241a36 0%, #3b2066 100%)",
      }}
    >
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 flex justify-between items-center p-6 backdrop-blur bg-white/30 dark:bg-gray-900/30 shadow-md">
        <div className="text-xl font-bold" style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}>
          VibeTarang
        </div>
        <button
          onClick={toggleTheme}
          className={`px-4 py-2 rounded-md font-semibold transition ${
            theme === "dark" ? "bg-purple-600 text-white" : "bg-gray-300 text-gray-800"
          } hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400`}
        >
          {theme === "dark" ? "Dark" : "Light"} Mode
        </button>
      </header>

      {/* Contact Info */}
      <div className="flex flex-col items-center mb-20">
        <img
          src={contact.avatar}
          alt={contact.name}
          className="w-36 h-36 rounded-full shadow-lg mb-4"
        />
        <h2 className="text-3xl font-semibold" style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}>
          {contact.name}
        </h2>
        <p className="text-sm mt-1" style={{ color: theme === "light" ? "#4B5563" : "#9CA3AF" }}>
          Calling...
        </p>
        <p className="text-xs mt-2 font-mono" style={{ color: theme === "light" ? "#6B7280" : "#D1D5DB" }}>
          {formatTime(callDuration)}
        </p>
      </div>

      {/* Controls */}
      <div className="flex space-x-10">
        <button
          onClick={() => setIsMuted((prev) => !prev)}
          className={`w-14 h-14 rounded-full flex justify-center items-center transition-shadow ${
            isMuted ? "bg-purple-600 text-white shadow-lg" : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-md"
          } hover:shadow-xl focus:outline-none`}
          aria-label="Toggle Mute"
        >
          <FaMicrophone size={22} />
        </button>

        <button
          onClick={() => setIsVideoOff((prev) => !prev)}
          className={`w-14 h-14 rounded-full flex justify-center items-center transition-shadow ${
            isVideoOff ? "bg-purple-600 text-white shadow-lg" : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-md"
          } hover:shadow-xl focus:outline-none`}
          aria-label="Toggle Video"
        >
          <FaVideo size={22} />
        </button>

        <button
          onClick={onEndCall}
          className="w-16 h-16 rounded-full bg-red-600 text-white shadow-lg flex justify-center items-center hover:bg-red-700 focus:outline-none transition"
          aria-label="End Call"
        >
          <FaPhoneSlash size={28} />
        </button>
      </div>

      {/* Additional Options */}
      <div className="flex space-x-8 mt-12">
        <button
          className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md text-gray-800 dark:text-gray-200 hover:shadow-lg transition"
          aria-label="Add Participant"
        >
          <FaUserPlus size={20} />
        </button>
        <button
          className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md text-gray-800 dark:text-gray-200 hover:shadow-lg transition"
          aria-label="Settings"
        >
          <FaCog size={20} />
        </button>
        <button
          className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md text-gray-800 dark:text-gray-200 hover:shadow-lg transition"
          aria-label="Chat"
        >
          <FaCommentDots size={20} />
        </button>
      </div>
    </div>
  );
}
