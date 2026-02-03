import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FiLogIn } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3500/api/auth/login", formData);

      toast.success("Login Successful!");

      localStorage.setItem("userInfo", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      setTimeout(() => {
        if (res.data.user.role === "admin") navigate("/admin/dashboard");
        else navigate("/student/dashboard");
      }, 1000);

    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <ToastContainer />
      <div className="bg-black shadow-xl rounded-xl p-8 w-full max-w-md">

        <div className="text-center mb-6">
          <FiLogIn className="mx-auto text-4xl text-pink-500" />
          <h2 className="text-2xl font-bold mt-2 text-white">Login</h2>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          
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
          
          <button
            type="submit"
            className="w-full hover:border hover:border-pink-500 hover:text-pink-500 hover:bg-black bg-pink-500 text-black py-3 rounded-3xl font-semibold hover:from-rose-300 hover:to-purple-400  transition shadow-lg"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-white">
          New user?{" "}
          <Link to="/register" className="text-pink-500 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
