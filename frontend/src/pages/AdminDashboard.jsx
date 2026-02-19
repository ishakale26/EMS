import React, { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../Components/EventCard";
import AddEventForm from "../components/AddEventForm";
import UpdateEventForm from "../components/UpdateEventForm";
import Navbar from "../components/Navbar";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const token = localStorage.getItem("token");

  const getEvents = async () => {
    const { data } = await axios.get("http://localhost:3500/api/events/all", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEvents(data.events);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3500/api/events/delete/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    getEvents();
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
  };

  useEffect(() => {
    getEvents();
  }, []);

  return (
    <div>

      <Navbar role="admin" />
      
      {showAddForm && (<AddEventForm onEventAdded={getEvents} />)
      }

      {/* Events */}
      <div className="flex flex-wrap gap-20 pt-10 p-20">
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard 
              key={event._id}
              event={event}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
            />
          ))
        ) : (
          <p>No events found.</p>
        )}
      </div>

      {editingEvent && (
        <UpdateEventForm
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onEventUpdated={getEvents}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import EventCard from "../components/EventCard";
// import AddEventForm from "../components/AddEventForm";
// import UpdateEventForm from "../components/UpdateEventForm";
// import Navbar from "../components/Navbar";

// const AdminDashboard = () => {
//   const [events, setEvents] = useState([]);
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [editingEvent, setEditingEvent] = useState(null);

//   const token = localStorage.getItem("token");

//   const getEvents = async () => {
//     const { data } = await axios.get(
//       "http://localhost:3500/api/events/all",
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );
//     setEvents(data.events);
//   };

//   const handleDelete = async (id) => {
//     await axios.delete(
//       `http://localhost:3500/api/events/delete/${id}`,
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );
//     getEvents();
//   };

//   const handleEdit = (event) => {
//     setEditingEvent(event);
//   };

//   useEffect(() => {
//     getEvents();
//   }, []);

//   return (
//     <div className="min-h-screen bg-zinc-900">
//       <Navbar role="admin" />

//       <div className="p-6">
    

//         {showAddForm && <AddEventForm onEventAdded={getEvents} />}

//         <div className="flex flex-wrap gap-10 mt-10">
//           {events.length > 0 ? (
//             events.map((event) => (
//               <EventCard
//                 key={event._id}
//                 event={event}
//                 handleDelete={handleDelete}
//                 handleEdit={handleEdit}
//               />
//             ))
//           ) : (
//             <p className="text-gray-400">No events found.</p>
//           )}
//         </div>
//       </div>

//       {/* {editingEvent && (
//         <UpdateEventForm
//           event={editingEvent}
//           onClose={() => setEditingEvent(null)}
//           onEventUpdated={getEvents}
//         />
//       )} */}
//     </div>
//   );
// };

// export default AdminDashboard;
