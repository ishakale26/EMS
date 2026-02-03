import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./Pages/adminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import AddEventForm from "./components/AddEventForm";
import RegisterEvent from "./pages/RegisterEvents";

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

  if (!token) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (role && userInfo.role !== role) {
    // Role doesn't match
    return <Navigate to="/login" />;
  }

  return children;
};

function App() {
  return (
    
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/create-event"
          element={
            <PrivateRoute role="admin">
              <AddEventForm />
            </PrivateRoute>
          }
        />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={
            <PrivateRoute role="student">
              <StudentDashboard />
            </PrivateRoute>
          }
        />

        {/* Redirect any unknown path to login */}
        <Route path="*" element={<Navigate to="/login" />} />
        <Route
  path="/student/register/:id"
  element={
    <PrivateRoute role="student">
      <RegisterEvent />
    </PrivateRoute>
  }
/>

      </Routes>
 
  );
}

export default App;
