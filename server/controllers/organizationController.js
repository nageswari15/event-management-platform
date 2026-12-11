
const Organization = require("../models/Organization");
const bcrypt = require("bcryptjs");


// Register organization
const registerOrganization = async (req, res) => {
  try {
    const {
      organizationName,
      email,
      phone,
      password,
      logo,
      description
    } = req.body;

    // Validate required fields
    if (!organizationName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    // Check existing email
    const existingOrganization = await Organization.findOne({ email });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create organization
    const organization = await Organization.create({
      organizationName,
      email,
      phone,
      password: hashedPassword,
      logo,
      description
    });

    res.status(201).json({
      success: true,
      message: "Organization registered successfully",
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email
      }
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
};

const jwt = require("jsonwebtoken");

const loginOrganization = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password"
      });
    }

    // Find organization by email
    const organization = await Organization.findOne({ email });

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare password with hashed password
    const isPasswordMatch = await bcrypt.compare(
      password,
      organization.password
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: organization._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
};

module.exports = {
  registerOrganization,
  loginOrganization
};
