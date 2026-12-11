const Event = require("../models/Event");
const Registration = require("../models/Registration");

const createEvent = async (req, res) => {
  try {
   const {
  title,
  description,
  category,
  eventDate,
  startTime,
  endTime,
  venue,
  bannerImage,
  capacity,
  registrationFields,
  registrationDeadline,
  highlights,
  schedule,
  speakers,
  sponsors,
  faqs,
   contactEmail,
  themeColor,
  ticketCategories,
 sectionVisibility,
sectionOrder
} = req.body;
    // Validate required fields
    if (
      !title ||
      !description ||
      !eventDate ||
      !startTime ||
      !endTime ||
      !venue ||
      !capacity
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    // Create event
    const event = await Event.create({
      title,
      description,
      category,
      eventDate,
      startTime,
      endTime,
      venue,
      bannerImage,
      capacity,
      registrationDeadline,
      registrationFields,
      ticketCategories,
      highlights,
schedule,
speakers,
sponsors,
faqs,
contactEmail,
themeColor,
sectionVisibility,
sectionOrder,
      organization: req.organizationId
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event
    });

  } catch (error) {
    console.error("Create Event Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating event"
    });
  }
};

const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({
      organization: req.organizationId
    }).sort({ createdAt: -1 });

    const registrationCounts = await Registration.aggregate([
      {
        $match: {
          event: { $in: events.map((event) => event._id) }
        }
      },
      {
        $group: {
          _id: "$event",
          count: { $sum: 1 }
        }
      }
    ]);

    const countMap = {};

    registrationCounts.forEach((item) => {
      countMap[item._id.toString()] = item.count;
    });

    const eventsWithCounts = events.map((event) => ({
      ...event.toObject(),
      registrationCount: countMap[event._id.toString()] || 0
    }));

    res.status(200).json({
      success: true,
      count: events.length,
      events: eventsWithCounts
    });

  } catch (error) {
    console.error("Get Events Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching events"
    });
  }
};
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      {
        _id: req.params.id,
        organization: req.organizationId
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event
    });

  } catch (error) {
    console.error("Update Event Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while updating event"
    });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({
      _id: req.params.id,
      organization: req.organizationId
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully"
    });

  } catch (error) {
    console.error("Delete Event Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while deleting event"
    });
  }
};

const publishEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organizationId
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    event.status = "published";
    await event.save();

    res.status(200).json({
      success: true,
      message: "Event published successfully",
      event
    });

  } catch (error) {
    console.error("Publish Event Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while publishing event"
    });
  }
};

const getPublicEvents = async (req, res) => {
  try {
    const events = await Event.find({
      status: "published"
    })
      .select("-organization")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: events.length,
      events
    });

  } catch (error) {
    console.error("Get Public Events Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching public events"
    });
  }
};

const getPublicEventById = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      status: "published"
    }).select("-organization");

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found"
      });
    }

    const registrations = await Registration.aggregate([
      { $match: { event: event._id } },
      {
        $group: {
          _id: "$ticketCategory",
          count: { $sum: 1 }
        }
      }
    ]);

    const registrationCounts = {};

    registrations.forEach((item) => {
      registrationCounts[item._id] = item.count;
    });

    const eventData = event.toObject();

    eventData.ticketCategories = (event.ticketCategories || []).map(
      (ticket) => ({
        ...ticket.toObject(),
        remainingQuantity: Math.max(
          0,
          ticket.quantity - (registrationCounts[ticket.name] || 0)
        )
      })
    );

    res.status(200).json({
      success: true,
      event: eventData
    });

  } catch (error) {
    console.error("Get Public Event Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching event"
    });
  }
};

module.exports = {
  createEvent,
  getMyEvents,
  updateEvent,
  deleteEvent,
  publishEvent,
getPublicEvents,
getPublicEventById
};