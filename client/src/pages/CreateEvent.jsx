
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  MenuItem,
  FormControlLabel,
  Checkbox,
  IconButton,
  Alert,
  Divider,
  Dialog,
DialogTitle,
DialogContent,
DialogActions,
  
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate,useParams } from "react-router-dom";
import API from "../services/api";

function CreateEvent() {
  const navigate = useNavigate();
  const { id } = useParams();
const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
  title: "",
  description: "",
  category: "Technology",
  eventDate: "",
  startTime: "",
  endTime: "",
  venue: "",
  bannerImage: "",
  capacity: 100,
  registrationDeadline: "",
  highlights: "",
  schedule: "",
  speakers: "",
  sponsors: "",
  faqs: "",
  contactEmail: "",
  themeColor: "#1976d2"
});
  const [registrationFields, setRegistrationFields] = useState([]);
  const [visibleSections, setVisibleSections] = useState({
  about: true,
  highlights: true,
  schedule: true,
  speakers: true,
  sponsors: true,
  faqs: true,
  contact: true
});
const [sectionOrder, setSectionOrder] = useState([
  "about",
  "highlights",
  "schedule",
  "speakers",
  "sponsors",
  "faqs",
  "contact"
]);
const moveSection = (index, direction) => {
  const updatedOrder = [...sectionOrder];
  const newIndex = index + direction;

  if (newIndex < 0 || newIndex >= updatedOrder.length) {
    return;
  }

  [updatedOrder[index], updatedOrder[newIndex]] = [
    updatedOrder[newIndex],
    updatedOrder[index]
  ];

  setSectionOrder(updatedOrder);
};

const sectionLabels = {
  about: "About",
  highlights: "Highlights",
  schedule: "Schedule",
  speakers: "Speakers",
  sponsors: "Sponsors",
  faqs: "FAQs",
  contact: "Contact"
};
  const [ticketCategories, setTicketCategories] = useState([
  { name: "General", price: 0, quantity: 100 }
]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  useEffect(() => {
  if (!isEditMode) return;

  const fetchEvent = async () => {
    try {
      setLoading(true);

      const response = await API.get("/events");
      const event = response.data.events.find(
        (item) => item._id === id
      );

      if (!event) {
        setError("Event not found.");
        return;
      }

      setFormData({
        title: event.title || "",
        description: event.description || "",
        category: event.category || "Technology",
        eventDate: event.eventDate
          ? event.eventDate.slice(0, 10)
          : "",
        startTime: event.startTime || "",
        endTime: event.endTime || "",
        venue: event.venue || "",
        bannerImage: event.bannerImage || "",
        capacity: event.capacity || 100,
        registrationDeadline: event.registrationDeadline
          ? event.registrationDeadline.slice(0, 10)
          : "",
        highlights: (event.highlights || []).join(", "),
        schedule: (event.schedule || []).join(", "),
        speakers: (event.speakers || []).join(", "),
        sponsors: (event.sponsors || []).join(", "),
        faqs: (event.faqs || [])
          .map((faq) => `${faq.question}|${faq.answer}`)
          .join("\\n"),
        contactEmail: event.contactEmail || "",
        themeColor: event.themeColor || "#1976d2"
      });

      setTicketCategories(event.ticketCategories || []);
      setRegistrationFields(event.registrationFields || []);

      setVisibleSections({
        about: true,
        highlights: true,
        schedule: true,
        speakers: true,
        sponsors: true,
        faqs: true,
        contact: true,
        ...(event.sectionVisibility || {})
      });

      setSectionOrder(
        event.sectionOrder || [
          "about",
          "highlights",
          "schedule",
          "speakers",
          "sponsors",
          "faqs",
          "contact"
        ]
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load event."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchEvent();
}, [id, isEditMode]);
  
 const toggleSection = (section) => {
  setVisibleSections((previous) => ({
    ...previous,
    [section]: !previous[section]
  }));
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addField = () => {
    setRegistrationFields([
      ...registrationFields,
      {
        label: "",
        type: "text",
        required: false,
        options: []
      }
    ]);
  };
  const addTicketCategory = () => {
  setTicketCategories([
    ...ticketCategories,
    { name: "", price: 0, quantity: 1 }
  ]);
};

const updateTicketCategory = (index, name, value) => {
  const updatedCategories = [...ticketCategories];
  updatedCategories[index][name] = value;
  setTicketCategories(updatedCategories);
};

const removeTicketCategory = (index) => {
  setTicketCategories(
    ticketCategories.filter((_, i) => i !== index)
  );
};
  const updateField = (index, name, value) => {
    const updatedFields = [...registrationFields];
    updatedFields[index][name] = value;
    setRegistrationFields(updatedFields);
  };

  const removeField = (index) => {
    setRegistrationFields(
      registrationFields.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("CREATE EVENT SUBMITTED");

    const validFields = registrationFields.every(
      (field) => field.label.trim() !== ""
    );

    if (!validFields) {
      setError("Please enter a label for every custom question.");
      return;
    }

    const fieldsWithOptions = registrationFields.filter(
      (field) =>
        ["dropdown", "radio", "checkbox"].includes(field.type)
    );

    if (
      fieldsWithOptions.some((field) => field.options.length === 0)
    ) {
      setError("Please add options to dropdown, radio or checkbox questions.");
      return;
    }
    const validTicketCategories = ticketCategories.every(
  (ticket) =>
    ticket.name.trim() !== "" &&
    Number(ticket.price) >= 0 &&
    Number.isFinite(Number(ticket.price)) &&
    Number.isInteger(Number(ticket.quantity)) &&
    Number(ticket.quantity) >= 1
);

if (!validTicketCategories) {
  setError("Please enter a valid name, price and quantity for every ticket category.");
  return;
}

const totalTicketQuantity = ticketCategories.reduce(
  (total, ticket) => total + Number(ticket.quantity),
  0
);

if (totalTicketQuantity > Number(formData.capacity)) {
  setError("Total ticket quantity cannot exceed maximum participants.");
  return;
}
console.log("SENDING EVENT DATA:", {
  ...formData,
  ticketCategories,
  sectionVisibility: visibleSections,
  sectionOrder,
  registrationFields
});

    setLoading(true);

    try {
  const eventPayload = {
    ...formData,
    capacity: Number(formData.capacity),
    registrationDeadline: formData.registrationDeadline || undefined,

    highlights: formData.highlights.split(",").map(item => item.trim()).filter(Boolean),
    schedule: formData.schedule.split(",").map(item => item.trim()).filter(Boolean),
    speakers: formData.speakers.split(",").map(item => item.trim()).filter(Boolean),
    sponsors: formData.sponsors.split(",").map(item => item.trim()).filter(Boolean),

    faqs: formData.faqs
      .split("\n")
      .filter(line => line.includes("|"))
      .map(line => {
        const [question, ...answerParts] = line.split("|");
        return {
          question: question.trim(),
          answer: answerParts.join("|").trim()
        };
      }),

    ticketCategories: ticketCategories.map((ticket) => ({
      name: ticket.name.trim(),
      price: Number(ticket.price),
      quantity: Number(ticket.quantity)
    })),

    sectionVisibility: visibleSections,
    sectionOrder,
    registrationFields
  };

  if (isEditMode) {
    await API.put(`/events/${id}`, eventPayload);
  } else {
    await API.post("/events", eventPayload);
  }

  navigate("/dashboard");
} catch (err) {
  setError(
    err.response?.data?.message || "Failed to save event."
  );
} finally {
  setLoading(false);
}
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom>
  {isEditMode ? "Edit Event" : "Create New Event"}
</Typography>

        <Typography color="text.secondary" mb={3}>
          Enter your event details and customize the registration form.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Typography variant="h6" mb={2}>
            Event Details
          </Typography>

          <TextField
            fullWidth
            label="Event Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            margin="normal"
          />

          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            multiline
            rows={3}
            margin="normal"
          />

          <TextField
            fullWidth
            select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            margin="normal"
          >
            {["Technology", "Business", "Education", "Music", "Sports", "General"].map((item) => (
              <MenuItem key={item} value={item}>{item}</MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            type="date"
            label="Event Date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            required
            margin="normal"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <Box display="flex" gap={2}>
            <TextField
              fullWidth
              label="Start Time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              placeholder="10:00 AM"
              required
              margin="normal"
            />

            <TextField
              fullWidth
              label="End Time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              placeholder="04:00 PM"
              required
              margin="normal"
            />
          </Box>

          <TextField
            fullWidth
            label="Venue"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
            margin="normal"
          />

          <TextField
            fullWidth
            label="Banner Image URL (optional)"
            name="bannerImage"
            value={formData.bannerImage}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            type="number"
            label="Maximum Participants"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            required
            inputProps={{ min: 1 }}
            margin="normal"
          />

          <TextField
            fullWidth
            type="date"
            label="Registration Deadline (optional)"
            name="registrationDeadline"
            value={formData.registrationDeadline}
            onChange={handleChange}
            margin="normal"
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Divider sx={{ my: 4 }} />

<Typography variant="h6" mb={2}>
  Ticket Categories
</Typography>

{ticketCategories.map((ticket, index) => (
  <Paper key={index} variant="outlined" sx={{ p: 2, mb: 2 }}>
    <Box display="flex" justifyContent="space-between">
      <Typography fontWeight="bold">
        Ticket {index + 1}
      </Typography>

      <IconButton
        color="error"
        onClick={() => removeTicketCategory(index)}
        disabled={ticketCategories.length === 1}
      >
        <DeleteIcon />
      </IconButton>
    </Box>

    <TextField
      fullWidth
      label="Category Name"
      value={ticket.name}
      onChange={(e) =>
        updateTicketCategory(index, "name", e.target.value)
      }
      required
      margin="normal"
    />

    <TextField
      fullWidth
      type="number"
      label="Ticket Price (₹)"
      value={ticket.price}
      onChange={(e) =>
        updateTicketCategory(index, "price", e.target.value)
      }
      inputProps={{ min: 0 }}
      required
      margin="normal"
    />

    <TextField
      fullWidth
      type="number"
      label="Ticket Quantity"
      value={ticket.quantity}
      onChange={(e) =>
        updateTicketCategory(index, "quantity", e.target.value)
      }
      inputProps={{ min: 1 }}
      required
      margin="normal"
    />
  </Paper>
))}

<Button
  variant="outlined"
  onClick={addTicketCategory}
>
  + Add Ticket Category
</Button>
<Divider sx={{ my: 4 }} />

<Typography variant="h6" mb={2}>
  Landing Page Builder
</Typography>

<Typography color="text.secondary" mb={2}>
  Customize the content displayed on your public event page.
</Typography>
<Typography fontWeight="bold" sx={{ mt: 2 }}>
  Manage Landing Page Sections
</Typography>

<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
  {sectionOrder.map((key, index) => (
    <Box
      key={key}
      sx={{ display: "flex", alignItems: "center" }}
    >
      <FormControlLabel
        control={
          <Checkbox
            checked={visibleSections[key]}
            onChange={() => toggleSection(key)}
          />
        }
        label={sectionLabels[key]}
      />

      <IconButton
        size="small"
        disabled={index === 0}
        onClick={() => moveSection(index, -1)}
      >
        <KeyboardArrowUpIcon />
      </IconButton>

      <IconButton
        size="small"
        disabled={index === sectionOrder.length - 1}
        onClick={() => moveSection(index, 1)}
      >
        <KeyboardArrowDownIcon />
      </IconButton>
    </Box>
  ))}
</Box>

<TextField
  fullWidth
  label="Event Highlights (comma separated)"
  name="highlights"
  value={formData.highlights}
  onChange={handleChange}
  placeholder="Networking, Expert Sessions, Live Demos"
  margin="normal"
/>

<TextField
  fullWidth
  label="Event Schedule (comma separated)"
  name="schedule"
  value={formData.schedule}
  onChange={handleChange}
  placeholder="10 AM - Opening, 11 AM - Workshop"
  margin="normal"
/>

<TextField
  fullWidth
  label="Speakers (comma separated)"
  name="speakers"
  value={formData.speakers}
  onChange={handleChange}
  placeholder="Speaker One, Speaker Two"
  margin="normal"
/>

<TextField
  fullWidth
  label="Sponsors (comma separated)"
  name="sponsors"
  value={formData.sponsors}
  onChange={handleChange}
  placeholder="Sponsor One, Sponsor Two"
  margin="normal"
/>

<TextField
  fullWidth
  label="FAQs (one question and answer per line, separated by |)"
  name="faqs"
  value={formData.faqs}
  onChange={handleChange}
  multiline
  rows={3}
  placeholder={"Is registration free? | Yes\nCan I cancel? | Contact the organizer"}
  margin="normal"
/>

<TextField
  fullWidth
  label="Contact Email"
  name="contactEmail"
  type="email"
  value={formData.contactEmail}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  fullWidth
  label="Landing Page Theme Color"
  name="themeColor"
  type="color"
  value={formData.themeColor}
  onChange={handleChange}
  margin="normal"
/>
          <Divider sx={{ my: 4 }} />

          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">
              Custom Registration Questions
            </Typography>

            <Button variant="outlined" onClick={addField}>
              + Add Question
            </Button>
          </Box>

          {registrationFields.map((field, index) => (
            <Paper
              key={index}
              variant="outlined"
              sx={{ p: 2, mt: 2 }}
            >
              <Box display="flex" justifyContent="space-between">
                <Typography fontWeight="bold">
                  Question {index + 1}
                </Typography>

                <IconButton
                  color="error"
                  onClick={() => removeField(index)}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>

              <TextField
                fullWidth
                label="Question Label"
                value={field.label}
                onChange={(e) =>
                  updateField(index, "label", e.target.value)
                }
                required
                margin="normal"
              />

              <TextField
                fullWidth
                select
                label="Question Type"
                value={field.type}
                onChange={(e) =>
                  updateField(index, "type", e.target.value)
                }
                margin="normal"
              >
                {[
                  "text",
                  "textarea",
                  "email",
                  "phone",
                  "number",
                  "dropdown",
                  "radio",
                  "checkbox",
                  "date"
                ].map((type) => (
                  <MenuItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </MenuItem>
                ))}
              </TextField>

              {["dropdown", "radio", "checkbox"].includes(field.type) && (
                <TextField
                  fullWidth
                  label="Options (comma separated)"
                  value={field.options.join(", ")}
                  onChange={(e) =>
                    updateField(
                      index,
                      "options",
                      e.target.value.split(",").map((option) => option.trim()).filter(Boolean)
                    )
                  }
                  helperText="Example: Fresher, 1-2 Years, 3+ Years"
                  margin="normal"
                />
              )}

              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.required}
                    onChange={(e) =>
                      updateField(index, "required", e.target.checked)
                    }
                  />
                }
                label="Required question"
              />
            </Paper>
          ))}
          <Button
  variant="outlined"
  fullWidth
  onClick={() => setPreviewOpen(true)}
>
  Preview Landing Page
</Button>

          <Box display="flex" gap={2} mt={4}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
            >
              {loading
  ? (isEditMode ? "Saving..." : "Creating...")
  : (isEditMode ? "Save Changes" : "Create Event")}
            </Button>
          </Box>
          
        </Box>
        <Dialog
  open={previewOpen}
  onClose={() => setPreviewOpen(false)}
  fullWidth
  maxWidth="md"
>
  <DialogTitle sx={{ color: formData.themeColor, fontWeight: "bold" }}>
    {formData.title || "Event Preview"}
  </DialogTitle>

  <DialogContent dividers>
    {formData.bannerImage && (
      <Box
        component="img"
        src={formData.bannerImage}
        alt="Event banner"
        sx={{ width: "100%", maxHeight: 250, objectFit: "cover", mb: 2 }}
      />
    )}

    <Typography variant="body1" paragraph>
      {formData.description || "Event description will appear here."}
    </Typography>

    <Typography variant="body2" paragraph>
      **Category:** {formData.category}
    </Typography>
    <Typography variant="body2" paragraph>
      **Date:** {formData.eventDate || "Not specified"}
    </Typography>
    <Typography variant="body2" paragraph>
      **Time:** {formData.startTime || "--"} - {formData.endTime || "--"}
    </Typography>
    <Typography variant="body2" paragraph>
      **Venue:** {formData.venue || "Not specified"}
    </Typography>

    {sectionOrder.map((section) => {
      if (!visibleSections[section]) return null;

      const content = {
        about: formData.description,
        highlights: formData.highlights,
        schedule: formData.schedule,
        speakers: formData.speakers,
        sponsors: formData.sponsors,
        faqs: formData.faqs,
        contact: formData.contactEmail
      }[section];

      if (!content?.trim()) return null;

      return (
        <Box key={section} sx={{ mt: 3 }}>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ color: formData.themeColor }}
          >
            {sectionLabels[section]}
          </Typography>
          <Typography sx={{ whiteSpace: "pre-line" }}>
            {content}
          </Typography>
        </Box>
      );
    })}

    <Divider sx={{ my: 3 }} />

    <Typography variant="h6" fontWeight="bold">
      Ticket Categories
    </Typography>

    {ticketCategories.map((ticket, index) => (
      <Typography key={index} sx={{ mt: 1 }}>
        {ticket.name || "Ticket"} — ₹{ticket.price} ({ticket.quantity} available)
      </Typography>
    ))}
  </DialogContent>

  <DialogActions>
    <Button onClick={() => setPreviewOpen(false)}>
      Close Preview
    </Button>
  </DialogActions>
</Dialog>
      </Paper>
    </Container>
  );
}

export default CreateEvent;
