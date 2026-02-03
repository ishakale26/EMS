import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddEventForm = ({ onEventAdded }) => {
  const navigate = useNavigate()
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Not authorized. Please login again.");
      setLoading(false);
      return;
    }

    await axios.post(
      "http://localhost:3500/api/events/add",
      { title, image, date, description },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
alert("Event Added successfully")
navigate("/admin/dashboard")
    setTitle("");
    setImage("");
    setDate("");
    setDescription("");

    if (onEventAdded) onEventAdded();
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Failed to add event");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center ">
     <form
      onSubmit={handleSubmit}
      className="w-full max-w-md p-5 rounded-2xl  bg-black shadow-2xl"
    >
      <h2 className="text-2xl mb-4 font-bold text-pink-400">Add New Event</h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <label className="block mb-2 text-gray-400">
        Title
        <input
          type="text"
          className="w-full border p-2 rounded "
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <label className="block mb-2 text-gray-400">
        Image URL
        <input
          type="text"
          className="w-full border p-2 rounded"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
      </label>

      <label className="block mb-2 text-gray-400">
        Date
        <input
          type="date"
          className="w-full border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </label>

      <label className="block mb-4 text-gray-400">
        Description
        <textarea
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="bg-pink-500 text-lg text-black font-medium px-4 py-2 rounded hover:bg-black hover:border hover:border-pink-500 hover:text-pink-500 w-full transition"
      >
        {loading ? "Adding..." : "Add Event"}
      </button>
    </form>
   </div>
  );
};

export default AddEventForm;
