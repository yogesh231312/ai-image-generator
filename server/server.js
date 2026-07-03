const express = require("express");
const cors = require("cors");
require("dotenv").config();
const imageRoutes = require("./routes/imageRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/", imageRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Image Generator API is Running...");
});



// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});