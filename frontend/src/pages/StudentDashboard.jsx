import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3500/api/events/all",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setEvents(data.events);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) {
    return <p className="p-4 text-center">Loading events...</p>;
  }

  return (
    <div>
      <Navbar role="student" />

      <div className="pt-10 p-20 flex flex-wrap gap-20">
        {events.length === 0 ? (
          <p>No events available</p>
        ) : (
          events.map((event) => (
            <div key={event._id} className="border p-3 rounded-lg w-[300px] bg-black">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-40 object-cover rounded"
              />

              <h2 className="text-xl text-pink-500 font-semibold mt-2">{event.title}</h2>
              <p className="text-gray-400">{event.date}</p>
              <p className="mt-1 text-white">{event.description}</p>

              <button
                onClick={() => navigate(`/student/register/${event._id}`)}
                className="bg-pink-600 hover:bg-pink-800 text-white px-3 py-1 rounded mt-2 "
              >
                Register
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
