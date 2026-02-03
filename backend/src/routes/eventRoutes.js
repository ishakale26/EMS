const express =require( "express");
const {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  registerStudent,
  unregisterStudent,
}=require("../controllers/eventController.js");

const { protect, admin, student } =require( "../middleware/authMiddleware.js");

const router = express.Router();

router.post("/add", protect, admin, createEvent); // only admin can add event
router.get("/all", protect, getEvents); // anyone logged in can see events

router.put("/update/:id", protect, admin, updateEvent); // admin only
router.delete("/delete/:id", protect, admin, deleteEvent); // admin only

router.post("/register/:eventId", protect, student, registerStudent); // student only
router.post("/unregister/:eventId", protect, student, unregisterStudent); // student only

router.get("/attendance/:id", (req, res) => {
  res.send("Attendance marked for event " + req.params.id);
});

module.exports=router;


