import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import CreateCustomer from "./pages/CreateAccount";
import Dashboard from "./pages/Dashboard";
import Banking from "./pages/Banking";
import History from "./pages/History";
import Profile from "./pages/Profile";

function App() {
  const location = useLocation();

  // Pages where Navbar should NOT appear
  const hideNavbarRoutes = ["/", "/login", "/createaccount"];

  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/createaccount" element={<CreateCustomer />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/banking" element={<Banking />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

// Wrap App with Router
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
