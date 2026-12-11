const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },


highlights: {
  type: [String],
  default: []
},

schedule: {
  type: [String],
  default: []
},

speakers: {
  type: [String],
  default: []
},

sponsors: {
  type: [String],
  default: []
},

faqs: [
  {
    question: String,
    answer: String
  }
],

contactEmail: {
  type: String,
  default: ""
},

themeColor: {
  type: String,
  default: "#1976d2"
},
sectionVisibility: {
  about: { type: Boolean, default: true },
  highlights: { type: Boolean, default: true },
  schedule: { type: Boolean, default: true },
  speakers: { type: Boolean, default: true },
  sponsors: { type: Boolean, default: true },
  faqs: { type: Boolean, default: true },
  contact: { type: Boolean, default: true }
},
sectionOrder: {
  type: [String],
  default: [
    "about",
    "highlights",
    "schedule",
    "speakers",
    "sponsors",
    "faqs",
    "contact"
  ]
},
    category: {
      type: String,
      default: "General"
    },

    eventDate: {
      type: Date,
      required: true
    },

    startTime: {
      type: String,
      required: true
    },

    endTime: {
      type: String,
      required: true
    },

    venue: {
      type: String,
      required: true
    },

    bannerImage: {
      type: String,
      default: ""
    },

    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    ticketCategories: [
  {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      default: 0,
      min: 0
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  }
],
    registrationFields: [
  {
    label: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: [
        "text",
        "textarea",
        "email",
        "phone",
        "number",
        "dropdown",
        "radio",
        "checkbox",
        "date"
      ],
      required: true
    },
    required: {
      type: Boolean,
      default: false
    },
    options: [String]
  }
],

    registrationDeadline: {
      type: Date
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    },
    registrationsClosed: {
  type: Boolean,
  default: false
},

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Event", eventSchema);