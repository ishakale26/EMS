import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FiUserPlus } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [loading, setLoading] = useState(false);

  const { name, email, password, role } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:3500/api/auth/register", formData);

      toast.success("Registration Successful!");

      setTimeout(() => navigate("/login"), 1000);

    } catch (error) {
       console.error("Registration error:", error);
      toast.error(error.response?.data?.message || "Error registering user");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-6">
      <ToastContainer />
      <div className="bg-black shadow-xl rounded-lg p-8 w-full max-w-md">

        <div className="text-center mb-6">
          <FiUserPlus className="mx-auto text-4xl text-pink-500" />
          <h2 className="text-2xl font-bold mt-2 text-white">Create Account</h2>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            value={name}
            onChange={onChange}
            placeholder="Full Name"
            className="w-full px-4 py-3 border rounded-3xl focus:ring focus:ring-pink-200 outline-none"
            required
          />

          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            placeholder="Email Address"
            className="w-full px-4 py-3 border rounded-3xl focus:ring focus:ring-pink-200 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-3xl focus:ring focus:ring-pink-200 outline-none"
            required
          />

          <select
            name="role"
            value={role}
            onChange={onChange}
            className="w-full px-4 py-3 border rounded-3xl focus:ring focus:ring-pink-200 outline-none"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="submit"
            className="w-full  hover:border hover:border-pink-500 hover:text-pink-500 hover:bg-black bg-pink-500 text-black  transition  py-3 rounded-3xl shadow-lg font-semibold  "
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-4 text-white">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-500 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
