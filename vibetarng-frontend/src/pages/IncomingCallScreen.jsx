import { useContext } from "react";
import { ThemeContext } from "../context/theme";
import { FaPhone, FaPhoneSlash } from "react-icons/fa";

export default function IncomingCallScreen({ contact, onAcceptCall, onRejectCall }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  if (!contact) {
    return <div>Loading incoming call...</div>;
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

      {/* Incoming Call Info */}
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
          Incoming Call...
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-16">
        <button
          onClick={onRejectCall}
          className="w-20 h-20 rounded-full bg-red-600 text-white shadow-lg flex justify-center items-center hover:bg-red-700 focus:outline-none transition"
          aria-label="Reject Call"
        >
          <FaPhoneSlash size={32} />
        </button>
        <button
          onClick={onAcceptCall}
          className="w-20 h-20 rounded-full bg-green-600 text-white shadow-lg flex justify-center items-center hover:bg-green-700 focus:outline-none transition"
          aria-label="Accept Call"
        >
          <FaPhone size={32} />
        </button>
      </div>
    </div>
  );
}
