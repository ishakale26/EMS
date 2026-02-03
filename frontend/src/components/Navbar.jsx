import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ role }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userInfo"); // remove login data
    navigate("/login"); // redirect to login page
  };

  return (
    <nav className="bg-black border-b border-pink-500/30 text-gray-100 px-6 py-3 flex justify-between items-center shadow-lg">

  {/* Brand */}
  <h1
    className="text-xl font-bold text-pink-400 cursor-pointer tracking-wide"
    onClick={() => navigate("/")}
  >
    Event Management System
  </h1>

  {/* Actions */}
  <div className="flex gap-4">

    <button
      className="hover:text-pink-400 transition"
      onClick={() => navigate(`/${role}/dashboard`)}
    >
      Dashboard
    </button>

    {role === "admin" && (
      <button
        className="hover:text-pink-400 transition"
        onClick={() => navigate("/admin/create-event")}
      >
        Create Event
      </button>
    )}

    <button
      className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded transition"
      onClick={handleLogout}
    >
      Logout
    </button>

  </div>
</nav>

  );
};

export default Navbar;
