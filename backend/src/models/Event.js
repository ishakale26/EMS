const mongoose = require ("mongoose");

const eventSchema = new mongoose.Schema({
    title:{
     type:String,
     required:true,
    },
    image: {
    type: String,    // URL of event image
    required: true
  },
  date: {
    type: String,    // event date
    required: true
  },
  description: {
    type: String,    // details
    required: true
  },

  registeredStudents: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // assuming you have User model
    },
  ],

}, 
{ timestamps: true });

module.exports = mongoose.model("Event", eventSchema);