import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

const RegisterEvent = () => {
  const { id } = useParams(); // event id
  const [event, setEvent] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const token = localStorage.getItem("token");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // fetch event
  const fetchEvent = async () => {
    const { data } = await axios.get(
      "http://localhost:3500/api/events/all",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const found = data.events.find((e) => e._id === id);
    setEvent(found);
  };
const handleRegister = async () => {
  try {
    const res = await axios.post(
      `http://localhost:3500/api/events/register/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert(res.data.message || "Registered successfully");
    setRegistered(true);
    setShowQR(true);

  } catch (error) {
    const msg = error.response?.data?.message;

    if (msg === "Already registered") {
      alert("You are already registered for this event.");
      setRegistered(true);   // keep status
      setShowQR(true);       // show QR again
    } else {
      alert(msg || "Registration failed");
    }
  }
};


  const handleUnregister = async () => {
    await axios.post(
      `http://localhost:3500/api/events/unregister/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setRegistered(false);
    setShowQR(false);
  };

  useEffect(() => {
    fetchEvent();
  }, []);

  if (!event) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6 max-w-md mx-auto border rounded shadow">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-40 object-cover rounded"
      />

      <h1 className="text-2xl font-bold mt-3">{event.title}</h1>
      <p className="text-gray-500">{event.date}</p>
      <p className="mt-2">{event.description}</p>

      {registered ? (
        <button
          onClick={handleUnregister}
          className="bg-red-600 text-white px-4 py-2 mt-4 rounded w-full"
        >
          Unregister
        </button>
      ) : (
        <button
          onClick={handleRegister}
          className="bg-green-600 text-white px-4 py-2 mt-4 rounded w-full"
        >
          Register
        </button>
      )}

      {/* QR CODE */}
      {showQR && (
        <div className="mt-6 text-center">
          <p className="font-semibold mb-2">Your Event QR Code</p>
          <div className="flex justify-center">
            <QRCodeCanvas
              value={`${event._id} | ${event.title} | ${userInfo?.name} | ${userInfo?.email}`}
              size={160}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Show this QR during event entry
          </p>
        </div>
      )}
    </div>
  );
};

export default RegisterEvent;
