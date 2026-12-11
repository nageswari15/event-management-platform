const crypto = require("crypto");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

const registerParticipant = async (req, res) => {
  try {
   const {
  participantName,
  email,
  phone,
  ticketCategory,
  customAnswers = []
} = req.body;
    const { eventId } = req.params;

    // Validate participant details
    if (!participantName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and phone"
      });
    }

    // Find published event
    const event = await Event.findOne({
      _id: eventId,
      status: "published"
    });

   if (event.registrationsClosed) {
  return res.status(400).json({
    success: false,
    message: "Registrations for this event are closed."
  });
}
// Validate selected ticket category
let selectedTicketCategory = "General";

if (event.ticketCategories && event.ticketCategories.length > 0) {
  const selectedCategory = event.ticketCategories.find(
    (category) => category.name === ticketCategory
  );

  if (!selectedCategory) {
    return res.status(400).json({
      success: false,
      message: "Please select a valid ticket category"
    });
  }

  const categoryRegistrationCount = await Registration.countDocuments({
    event: eventId,
    ticketCategory: selectedCategory.name
  });

  if (categoryRegistrationCount >= selectedCategory.quantity) {
    return res.status(400).json({
      success: false,
      message: "Sorry, this ticket category is sold out"
    });
  }

  selectedTicketCategory = selectedCategory.name;
}
    // Validate custom registration answers
if (!Array.isArray(customAnswers)) {
  return res.status(400).json({
    success: false,
    message: "Custom answers must be an array"
  });
}

for (const field of event.registrationFields || []) {
  if (field.required) {
    const answer = customAnswers.find(
      (item) => item.fieldLabel === field.label
    );

    const value = answer?.value;

    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: `${field.label} is required`
      });
    }
  }
}

   // Check registration deadline
if (event.registrationDeadline) {
  const deadline = new Date(event.registrationDeadline);
  deadline.setHours(23, 59, 59, 999);

  if (new Date() > deadline) {
    return res.status(400).json({
      success: false,
      message: "Registration deadline has passed"
    });
  }
}

    // Check event capacity
    const registrationCount = await Registration.countDocuments({
      event: eventId
    });

    if (registrationCount >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: "Sorry, event registration is full"
      });
    }

    // Generate unique registration ID
    const registrationId =
      "REG-" + crypto.randomBytes(4).toString("hex").toUpperCase();

    // Save participant registration
   const registration = await Registration.create({
  event: event._id,
  organization: event.organization,
  participantName,
  email,
  phone,
  ticketCategory: selectedTicketCategory,
  registrationId,
  customAnswers
});
    res.status(201).json({
      success: true,
      message: "Registration successful",
      registration
    });

  } catch (error) {
    console.error("Registration Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
};

const getEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Verify that this event belongs to the logged-in organization
    const event = await Event.findOne({
      _id: eventId,
      organization: req.organizationId
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    const search = req.query.search || "";

const registrations = await Registration.find({
  event: eventId,
  $or: [
    { participantName: { $regex: search, $options: "i" } },
    { email: { $regex: search, $options: "i" } },
    { registrationId: { $regex: search, $options: "i" } }
  ]
}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      registrations
    });

  } catch (error) {
    console.error("Get Registrations Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching registrations"
    });
  }
};

const exportRegistrationsCSV = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Verify event ownership
    const event = await Event.findOne({
      _id: eventId,
      organization: req.organizationId
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    const registrations = await Registration.find({
      event: eventId
    }).sort({ createdAt: -1 });

    // Create CSV content
    const headers = [
  "Registration ID",
  "Participant Name",
  "Email",
  "Phone",
  "Ticket Category",
  "Registration Date"
];

    const rows = registrations.map((item) => [
  item.registrationId,
  item.participantName,
  item.email,
  item.phone,
  item.ticketCategory || "General",
  item.createdAt.toISOString()
]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(","))
    ].join("\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="event-${eventId}-registrations.csv"`
    );

    res.status(200).send("\uFEFF" + csvContent);

  } catch (error) {
    console.error("CSV Export Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while exporting registrations"
    });
  }
};
module.exports = {
  registerParticipant,
  getEventRegistrations,
  exportRegistrationsCSV
};