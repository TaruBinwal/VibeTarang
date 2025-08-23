import { useContext, useState, useRef, useEffect } from "react";
import { ThemeContext } from "../context/theme";
import { FaPhone, FaVideo, FaSmile, FaPaperclip, FaEllipsisV } from "react-icons/fa";

const contacts = [
  { id: 1, name: "Steven Crown", avatar: "https://i.pravatar.cc/32?img=1", lastMessage: "Hey, how are you?", lastTime: "4:20 PM", online: true },
  { id: 2, name: "Mary Friend", avatar: "https://i.pravatar.cc/32?img=2", lastMessage: "See you tomorrow", lastTime: "1:15 PM", online: false },
];

export default function ChatPage() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [selectedContactId, setSelectedContactId] = useState(contacts[0].id);
  const [messages, setMessages] = useState([
    { id: 1, senderId: 1, text: "Hey, how are you?", time: "4:20 PM" },
    { id: 2, senderId: 0, text: "All good! How are you?", time: "4:21 PM" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((msgs) => [
      ...msgs,
      {
        id: Date.now(),
        senderId: 0,
        text: input.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInput("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectedContact = contacts.find((c) => c.id === selectedContactId);

  // Panel and bubble colors consistent with home page
  const panelBgLight = "rgba(255, 255, 255, 0.1)";
  const panelBgDark = "rgba(23, 34, 59, 0.9)";
  const sentBubbleColor = "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg";
  const receivedBubbleColor =
    theme === "light"
      ? "bg-white/60 text-gray-900 shadow-sm"
      : "bg-gray-700 text-gray-100 shadow-md";

  const inputBgLight = "rgba(255, 255, 255, 0.3)";
  const inputBgDark = panelBgDark;

  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          theme === "light"
            ? "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
            : "linear-gradient(135deg, #241a36 0%, #3b2066 100%)",
      }}
    >
      {/* Sidebar */}
      <aside
        className="w-72 shrink-0 flex flex-col p-4 overflow-y-auto shadow-lg rounded-tr-3xl backdrop-blur-md"
        style={{
          backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
        }}
      >
        <h2 className="text-lg font-bold mb-5" style={{ color: theme === "light" ? "#4E9AF1" : "#A5B4FC" }}>
          Contacts
        </h2>
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContactId(contact.id)}
              className={`flex items-center p-2 rounded-xl cursor-pointer transition ${
                contact.id === selectedContactId
                  ? "bg-blue-100 dark:bg-blue-900"
                  : "hover:bg-blue-50 dark:hover:bg-gray-800"
              }`}
            >
              <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full shadow-md" />
              <div className="ml-3 flex flex-col flex-1 truncate">
                <span
                  className="font-semibold truncate"
                  style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}
                >
                  {contact.name}
                </span>
                <p className="text-xs truncate" style={{ color: theme === "light" ? "#6B7280" : "#9CA3AF" }}>
                  {contact.lastMessage}
                </p>
              </div>
              <span className="text-xs font-mono" style={{ color: theme === "light" ? "#6B7280" : "#9CA3AF" }}>
                {contact.lastTime}
              </span>
            </div>
          ))}
        </div>
        <button
          className="mt-6 py-2 rounded-xl bg-gradient-to-r from-purple-400 to-blue-400 text-white font-bold shadow hover:from-blue-400 hover:to-purple-400 transition"
        >
          New Chat
        </button>
      </aside>

      {/* Chat */}
      <main
        className="flex-1 flex flex-col"
        style={{
          backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
          backdropFilter: "blur(12px)",
          borderRadius: "0 0 0 16px",
        }}
      >
        {/* Header */}
        <header
          className="flex items-center justify-between px-6 py-5 rounded-b-3xl shadow-md backdrop-blur-md"
          style={{
            backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
            borderBottom: `1px solid ${theme === "light" ? "rgba(0,0,0,0.1)" : "#2D3B62"}`,
          }}
        >
          <div className="flex items-center space-x-4">
            <img src={selectedContact.avatar} alt={selectedContact.name} className="w-12 h-12 rounded-full shadow-md" />
            <div>
              <h3 className="text-lg font-semibold" style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}>
                {selectedContact.name}
              </h3>
              <p className="text-xs" style={{ color: theme === "light" ? "#6B7280" : "#9CA3AF" }}>
                {selectedContact.online ? "Online" : "Offline"}
              </p>
            </div>
          </div>
          <div className="flex space-x-4 items-center">
            <button
              onClick={toggleTheme}
              className={`px-4 py-2 rounded-md font-semibold transition ${
                theme === "dark" ? "bg-purple-600 text-white" : "bg-gray-300 text-gray-800"
              } hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400`}
            >
              {theme === "dark" ? "Dark" : "Light"} Mode
            </button>
            <button className="p-3 rounded-full bg-blue-400 hover:bg-blue-600 text-white shadow-lg transition">
              <FaPhone />
            </button>
            <button className="p-3 rounded-full bg-blue-400 hover:bg-blue-600 text-white shadow-lg transition">
              <FaVideo />
            </button>
            <button className="p-3 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition">
              <FaEllipsisV />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div
          className="flex-1 px-8 py-6 overflow-y-auto space-y-5"
          style={{
            backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
            backdropFilter: "blur(8px)",
          }}
        >
          {messages.map((m) => {
            const isMe = m.senderId === 0;
            return (
              <div key={m.id} className={`flex items-end ${isMe ? "justify-end" : "justify-start"}`}>
                {!isMe && (
                  <img
                    src={contacts.find((c) => c.id === m.senderId)?.avatar}
                    alt="avatar"
                    className="w-8 h-8 rounded-full mr-3 shadow"
                  />
                )}
                <div
                  className={`max-w-[65%] px-6 py-3 rounded-3xl shadow ${isMe ? sentBubbleColor : receivedBubbleColor}`}
                >
                  {m.text}
                  <div className="text-xs mt-1" style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}>
                    {m.time}
                  </div>
                </div>
                {isMe && (
                  <img src="https://i.pravatar.cc/32?img=3" alt="my avatar" className="w-8 h-8 rounded-full ml-3 shadow" />
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <footer
          className="flex px-6 py-4 rounded-t-3xl shadow-md backdrop-blur-md"
          style={{
            backgroundColor: theme === "light" ? inputBgLight : panelBgDark,
          }}
        >
          <button className="p-3 text-blue-500 hover:text-blue-600">
            <FaSmile size={22} />
          </button>
          <button className="p-3 text-blue-500 hover:text-blue-600">
            <FaPaperclip size={22} />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 mx-4 px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            style={{
              backgroundColor: theme === "light" ? inputBgLight : panelBgDark,
              borderColor: theme === "light" ? "#E5E7EB" : "#2D3B62",
              color: theme === "light" ? "#1F2937" : "#E4E9F0",
            }}
          />
          <button
            onClick={sendMessage}
            className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-full text-white font-semibold hover:from-purple-500 hover:to-blue-500 transition-shadow shadow-lg"
          >
            Send
          </button>
        </footer>
      </main>
    </div>
  );
}
