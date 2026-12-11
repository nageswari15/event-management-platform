const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const Organization = require("../models/Organization");
const {
  registerOrganization,
  loginOrganization
} = require("../controllers/organizationController");

// Organization registration
router.post("/register", registerOrganization);

// Organization login
router.post("/login", loginOrganization);

// Protected route - Get organization profile
router.get("/profile", protect, async (req, res) => {
  try {
    const organization = await Organization.findById(
      req.organizationId
    ).select("-password");

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found"
      });
    }

    res.status(200).json({
      success: true,
      organization
    });

  } catch (error) {
  console.error("Profile API Error:", error);

  res.status(500).json({
    success: false,
    message: "Server error",
    error: error.message
  });
}
});

module.exports = router;