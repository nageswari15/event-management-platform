const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    ticketCategory: {
  type: String,
  required: true
},

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },

    participantName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true
    },

    registrationId: {
      type: String,
      required: true,
      unique: true
    },
    customAnswers: [
  {
    fieldLabel: {
      type: String
    },
    value: {
      type: mongoose.Schema.Types.Mixed
    }
  }
],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Registration", registrationSchema);