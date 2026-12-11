const express = require("express");
const router = express.Router();

const {
  registerParticipant,
  getEventRegistrations,
  exportRegistrationsCSV
} = require("../controllers/registrationController");

const protect = require("../middleware/authMiddleware");

// Public participant registration
router.post("/:eventId", registerParticipant);

// Export participants as CSV
router.get("/:eventId/export", protect, exportRegistrationsCSV);

// Get registered participants
router.get("/:eventId", protect, getEventRegistrations);

module.exports = router;