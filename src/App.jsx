import "./App.css";
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Pages
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import ForgetPassword from "./pages/ForgetPassword";
import Login from "./pages/Login";
import SignupPage from "./pages/SignupPage";
import OpportunityListing from "./pages/OpportunityListPage";

// Layout Components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // keep true for testing
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  // 🔆 Sync Tailwind dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const authPages = ["/login", "/signup", "/forgot-password"];
  const isAuthPage = authPages.includes(location.pathname);

  const showSidebar =
    isAuthenticated &&
    !isAuthPage &&
    (location.pathname.startsWith("/dashboard") ||
      location.pathname.startsWith("/opportunities"));

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen flex flex-col transition-colors duration-300">
      {/* Sidebar */}
      {showSidebar && (
        <Sidebar
          active={
            location.pathname.includes("opportunities")
              ? "Eco Opportunities"
              : "Dashboard"
          }
          onLogout={handleLogout}
        />
      )}

      {/* Header */}
      {!isAuthPage && (
        <Header
          isAuthenticated={isAuthenticated}
          onLogin={handleLogin}
          onLogout={handleLogout}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          hasSidebar={showSidebar}
        />
      )}

      {/* Main Content */}
      <main
        className={`flex-1 flex flex-col transition-all duration-300 ${
          showSidebar ? "ml-64" : "ml-0"
        }`}
      >
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<LandingPage onLogin={handleLogin} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />

          {/* Protected Pages */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <Dashboard onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/opportunities"
            element={
              isAuthenticated ? (
                <OpportunityListing />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    // <Router>
      <AppContent />
    // </Router>
  );
}
