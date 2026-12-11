const express = require("express");
const router = express.Router();

const {
  createEvent,
  getMyEvents,
  updateEvent,
  deleteEvent,
  publishEvent,
  getPublicEvents,
  getPublicEventById
} = require("../controllers/eventController");
const protect = require("../middleware/authMiddleware");

// Public routes
router.get("/public", getPublicEvents);
router.get("/public/:id", getPublicEventById);

// Protected routes
router.post("/", protect, createEvent);
router.get("/", protect, getMyEvents);
router.put("/:id", protect, updateEvent);
router.delete("/:id", protect, deleteEvent);
router.patch("/:id/publish", protect, publishEvent);
module.exports = router;