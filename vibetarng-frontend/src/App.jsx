import React from "react";
import {  Routes, Route,Navigate  } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import AudioCallingScreen from "./pages/AudioCallingScreen";
// Import other page components here as needed

const App = () => {
  return (
    
      <Routes>
        
      <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
           <Route path="/home" element={<HomePage />} />
            <Route path="/chat" element={<ChatPage />} />
             <Route path="/audioCall" element={<AudioCallingScreen />} />
        {/* Add more routes here, e.g., home page, dashboard */}
      </Routes>
  
  );
};

export default App;
