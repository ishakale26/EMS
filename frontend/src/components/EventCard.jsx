import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";


const EventCard = ({ event, handleDelete, handleEdit }) => {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="border border-gray-300 rounded-2xl p-3 w-[300px] shadow bg-black">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-40 object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-2 text-pink-500">{event.title}</h2>
      <p className="text-gray-400">{event.date}</p>
      <p className="text-md mt-1 text-white">{event.description}</p>

      {/* Buttons */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => handleEdit(event)}
          className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-3 py-1 rounded-lg font-semibold transition"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(event._id)}
          className="border border-red-500 text-red-500  hover:bg-red-700 hover:text-white px-3 py-1 rounded-lg font-semibold transition"
        >
          Delete
        </button>
      </div>

      {/* QR Button */}
      <button
        onClick={() => setShowQR(!showQR)}
        className="bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded w-full mt-4"
      >
        {showQR ? "Hide QR" : "Show QR"}
      </button>

      {/* QR Code Display */}
      {showQR && (
        <div className="mt-3 flex justify-center">
          <QRCodeCanvas value={event._id} size={130} />

        </div>
      )}
    </div>

  );
};

export default EventCard;
