const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./src/routes/authRoutes");
const eventRoutes = require("./src/routes/eventRoutes")

const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));


app.use(express.json());


app.get("/", (req, res) => {
  res.send("EMS BACKEND 🔥🔥🔥");
});

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(console.log);



// server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// jwt
console.log("JWT_SECRET:", process.env.JWT_SECRET);

