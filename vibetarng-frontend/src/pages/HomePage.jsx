import { useContext, useState } from "react";
import { ThemeContext } from "../context/theme";
import { useNavigate } from "react-router-dom";
const TABS = ["Chats", "Calls", "Contacts"];

export default function HomePage() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("Chats");
  

  // Background gradients for light and dark
  const gradientLight = "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)";
  const gradientDark = "linear-gradient(135deg, #241a36 0%, #3b2066 100%)";

  // Panel backgrounds with translucency and blur (adjust alpha for effect)
  const panelBgLight = "rgba(255, 255, 255, 0.1)";
  const panelBgDark = "rgba(23, 34, 59, 0.9)";
   const navigate = useNavigate();

  const handleNewChatClick = () => {
    console.log("button presses register");
       navigate("/chat");
   // navigate("/register"); // Redirect to your registration route
  };
  
 
  //audioCall

  const handleNewCallClick = () => {
  // Send a random contact (can hardcode for demo)
  const demoContact = {
    name: "Demo User",
    avatar: "https://i.pravatar.cc/150?u=demoUser",
    // add any extra fields your screen expects
  };
  navigate("/audioCall", { state: { contact: demoContact } });
};

// check screnn for incoming call 

const demoIncomingContact = {
  name: "Alice Johnson",
  avatar: "https://i.pravatar.cc/150?u=alicejohnson",
  // add any other data as needed
};

const handleIncomingCallClick = () => {
  navigate("/incomingAudioCall", { state: { contact: demoIncomingContact } });
};
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: theme === "light" ? gradientLight : gradientDark,
      }}
    >
      {/* Header */}
      <header
        className="flex justify-between items-center px-6 py-4 backdrop-blur-md shadow-lg"
        style={{
          backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
          borderBottom: "1px solid rgba(0,0,0,0.1)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          className="font-extrabold text-lg"
          style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}
        >
          VibeTarang
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-md font-semibold"
            style={{
              background: "linear-gradient(to right, #2563EB, #4E9AF1)",
              color: "white",
              boxShadow: "0 4px 14px rgba(37, 99, 235, 0.39)",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(to right, #4E9AF1, #2563EB)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(to right, #2563EB, #4E9AF1)")
            }
          >
            {theme === "light" ? "Dark" : "Light"} Mode
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="px-3 py-2 rounded-md border font-medium"
            style={{
              borderColor: theme === "light" ? "#E5E7EB" : "#2D3B62",
              color: theme === "light" ? "#1F2937" : "#E4E9F0",
              backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
              backdropFilter: "blur(12px)",
            }}
          >
            {sidebarOpen ? "Collapse" : "Expand"} Sidebar
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside
            className="w-72 flex flex-col p-4 overflow-y-auto shadow-lg"
            style={{
              backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
              backdropFilter: "blur(12px)",
              borderRight:
                theme === "light" ? "1px solid #E5E7EB" : "1px solid #2D3B62",
              borderRadius: "0 16px 16px 0",
              boxShadow: theme === "light"
                ? "0 4px 30px rgba(0,0,0,0.05)"
                : "0 4px 30px rgba(0,0,0,0.5)",
            }}
          >
            {/* Avatar & Status */}
            <div className="flex items-center gap-4 mb-6">
              <div className="rounded-full w-12 h-12 bg-gray-300 dark:bg-gray-700"></div>
              <div>
                <div
                  style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}
                  className="font-semibold"
                >
                  User Name
                </div>
                <div
                  style={{ color: theme === "light" ? "#6B7280" : "#8B95A1" }}
                  className="text-xs"
                >
                  Online
                </div>
              </div>
            </div>

            {/* Search bar */}
            <input
              type="text"
              placeholder="Search"
              className="w-full px-3 py-2 rounded-md mb-4 font-medium"
              style={{
                backgroundColor:
                  theme === "light" ? "#F3F4F6" : "#334A78",
                color: theme === "light" ? "#1F2937" : "#E4E9F0",
                border: theme === "light" ? "1px solid #E5E7EB" : "1px solid #2D3B62",
                backdropFilter: "blur(12px)",
              }}
            />
            
            {/* Tabs */}
            <div className="flex gap-2 mb-4 font-medium text-sm">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 py-2 rounded-lg transition"
                  style={{
                    backgroundColor:
                      activeTab === tab
                        ? (theme === "light"
                          ? "#2563EB"
                          : "#4E9AF1")
                        : "transparent",
                    color:
                      activeTab === tab
                        ? "white"
                        : (theme === "light"
                          ? "#6B7280"
                          : "#8B95A1"),
                    boxShadow: activeTab === tab
                      ? "0 4px 14px rgb(37 99 235 / 39%)"
                      : "none",
                    fontWeight: activeTab === tab ? "700" : "500",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* List */}
            <div
              className="space-y-3"
              style={{
                maxHeight: "calc(100vh - 256px)",
                overflowY: "auto",
              }}
            >
              {[...Array(8)].map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 rounded-lg cursor-pointer select-none transition hover:brightness-95"
                  style={{
                    backgroundColor:
                      idx === 0 && activeTab === "Chats"
                        ? (theme === "light" ? "#2563EB" : "#4E9AF1")
                        : "transparent",
                    color:
                      idx === 0 && activeTab === "Chats"
                        ? "white"
                        : (theme === "light" ? "#1F2937" : "#E4E9F0"),
                  }}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-400 dark:bg-gray-700"></div>
                  <div className="flex-1 truncate">
                    <div className="font-semibold truncate">{`Contact ${idx + 1}`}</div>
                    <div
                      className="text-xs truncate"
                      style={{ color: theme === "light" ? "#6B7280" : "#8B95A1" }}
                    >
                      Last message or call preview...
                    </div>
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: theme === "light" ? "#6B7280" : "#8B95A1" }}
                  >
                    {`12:3${idx} PM`}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Main Dashboard */}
        <main
          className="flex-1 p-6 overflow-y-auto"
          style={{
            backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
            backdropFilter: "blur(12px)",
            borderRadius: "16px 0 0 16px",
            marginLeft: sidebarOpen ? 0 : -72,
            transition: "margin-left 0.25s",
          }}
        >
          <div
            className="text-xl font-bold mb-3"
            style={{ color: theme === "light" ? "#1F2937" : "#E4E9F0" }}
          >
            Recent Activity
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 font-medium text-sm">
            <div
              className="p-4 rounded-xl shadow-md"
              style={{
                backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
                color: theme === "light" ? "#1F2937" : "#E4E9F0",
              }}
            >
              <div className="font-semibold mb-2">Missed Calls</div>
              <div>No missed calls</div>
            </div>
            <div
              className="p-4 rounded-xl shadow-md"
              style={{
                backgroundColor: theme === "light" ? panelBgLight : panelBgDark,
                color: theme === "light" ? "#1F2937" : "#E4E9F0",
              }}
            >
              <div className="font-semibold mb-2">Unread Messages</div>
              <div>No unread messages</div>
            </div>
            <div className="flex gap-2">
              {["New Chat", "New Call", "Create Group"].map((action) => (
                <button
                  key={action}
                  className="flex-1 rounded-lg py-2 font-semibold transition"
                  style={{
                    background: "linear-gradient(to right, #2563EB, #4E9AF1)",
                    color: "white",
                    boxShadow: "0 4px 14px rgb(37 99 235 / 39%)",
                    fontWeight: "600",
                  }}
                  onMouseEnter={e =>
                    (e.currentTarget.style.background =
                      "linear-gradient(to right, #4E9AF1, #2563EB)")
                  }
                  onMouseLeave={e =>
                    (e.currentTarget.style.background =
                      "linear-gradient(to right, #2563EB, #4E9AF1)")
                  }
                    onClick={() => {
            if (action === "New Chat") handleNewChatClick();
             if (action === "New Call") handleNewCallClick();
               if (action === "Create Group") handleIncomingCallClick();
           
          }}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              color: theme === "light" ? "#6B7280" : "#8B95A1",
              fontWeight: "400",
            }}
          >
           
          </div>
        </main>
      </div>
    </div>
  );
}
