import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateEventForm = ({ event, onClose, onEventUpdated }) => {
  const [title, setTitle] = useState(event.title || "");
  const [image, setImage] = useState(event.image || "");
  const [date, setDate] = useState(event.date ? event.date.split("T")[0] : "");
  const [description, setDescription] = useState(event.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Update local state when event changes (if modal reopens with different event)
  useEffect(() => {
    setTitle(event.title || "");
    setImage(event.image || "");
    setDate(event.date ? event.date.split("T")[0] : "");
    setDescription(event.description || "");
  }, [event]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3500/api/events/update/${event._id}`,
        { title, image, date, description },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      onEventUpdated(); // refresh events list in parent
      onClose();        // close modal
    } catch (err) {
      setError("Failed to update event");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded max-w-md w-full"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <h2 className="text-2xl mb-4 font-bold">Update Event</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">
            Title:
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <label className="block mb-2">
            Image URL:
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
          </label>

          <label className="block mb-2">
            Date:
            <input
              type="date"
              className="w-full border p-2 rounded"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </label>

          <label className="block mb-4">
            Description:
            <textarea
              className="w-full border p-2 rounded"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-700 hover:text-white"
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEventForm;
