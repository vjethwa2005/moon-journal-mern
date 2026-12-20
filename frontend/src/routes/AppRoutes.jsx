
import { useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Dashboard from "../pages/private/Dashboard";
import LunaChat from "../pages/private/LunaChat";
import LunaWidget from "../pages/private/LunaWidget";
import WriteEntry from "../pages/private/WriteEntry";

import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";

import { AuthContext } from "../context/AuthContext";

const AppRoutes = () => {
  // Hooks must be inside the component
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/write" element={<WriteEntry />} />
        <Route path="/luna" element={<LunaChat />} />
      </Routes>

      {/* Show floating Luna only when logged in */}
      {user && <LunaWidget />}
    </BrowserRouter>
  );
};

export default AppRoutes;
