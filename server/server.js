
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");

const connectDB = require("./config/db");

const app = express();
const organizationRoutes = require("./routes/organizationRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/organizations", organizationRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Management API is running!"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
