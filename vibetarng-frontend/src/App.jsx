import React from "react";
import {  Routes, Route,Navigate  } from "react-router-dom";
import Login from "./components/Login";
// Import other page components here as needed

const App = () => {
  return (
    
      <Routes>
        
      <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        {/* Add more routes here, e.g., home page, dashboard */}
      </Routes>
  
  );
};

export default App;
