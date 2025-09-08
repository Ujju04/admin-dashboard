import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import MainAdminDashboard from "./components/MainAdminDashboard";
import LowerAdminDashboard from "./components/LowerAdminDashboard";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage if exists
    const savedUser = localStorage.getItem("adminUser");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user:", error);
        localStorage.removeItem("adminUser");
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Login route */}
          <Route
            path="/"
            element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={`/${user.role === 'Main Admin' ? 'MainAdminDashboard' : 'LowerAdminDashboard'}`} />}
          />

          {/* Demo route for Main Admin */}
          <Route
            path="/MainAdminDashboard"
            element={
              <MainAdminDashboard
                user={user || { name: "Admin Demo", role: "Main Admin", department: "Demo Dept" }}
                onLogout={handleLogout}
              />
            }
          />

          {/* Demo route for Lower Admin */}
          <Route
            path="/LowerAdminDashboard"
            element={
              <LowerAdminDashboard
                user={user || { name: "Worker Demo", role: "Lower Admin", department: "Demo Dept" }}
                onLogout={handleLogout}
              />
            }
          />

          {/* Fallback for unknown paths */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
