const Event = require("../models/Event")

exports.createEvent =async (req,res)=>{
  try{
    const {title , image , date , description}=req.body;

  const event = await Event.create({
    title,
    image,
    date,
    description
  });

  res.status(200).json({
    success:true,
    message:"event created successfully",
    event
})
  }
  catch(error){
    res.status(500).json({
        message:"Error while creatin event",
        error: error.message
    })
  }
}
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();

    res.status(200).json({
      success: true,
      events
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error while fetching events",
      error: error.message
    });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;

    const updatedEvent = await Event.findByIdAndUpdate(
      eventId,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      updatedEvent
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error while updating event",
      error: error.message
    });
  }
};
exports.deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;

    await Event.findByIdAndDelete(eventId);

    res.status(200).json({
      success: true,
      message: "Event deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error while deleting event",
      error: error.message
    });
  }
};


// Register student to event
exports.registerStudent = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const studentId = req.user._id; // assuming auth middleware sets req.user

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.registeredStudents.includes(studentId)) {
      return res.status(400).json({ message: "Already registered" });
    }

    event.registeredStudents.push(studentId);
    await event.save();

    res.status(200).json({ message: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unregister student from event
exports.unregisterStudent = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const studentId = req.user._id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    event.registeredStudents = event.registeredStudents.filter(
      (id) => id.toString() !== studentId.toString()
    );

    await event.save();

    res.status(200).json({ message: "Unregistered successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
