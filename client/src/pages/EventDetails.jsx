
import { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  CircularProgress,
  Alert
} from "@mui/material";
import { useParams } from "react-router-dom";
import API from "../services/api";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [answers, setAnswers] = useState({});
  const [ticketCategory, setTicketCategory] = useState("");

  const [participant, setParticipant] = useState({
    participantName: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await API.get(`/events/public/${id}`);
        setEvent(response.data.event);
      } catch (err) {
        setError("Event not found or unavailable.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleParticipantChange = (e) => {
    setParticipant({
      ...participant,
      [e.target.name]: e.target.value
    });
  };

  const handleAnswerChange = (label, value) => {
    setAnswers({
      ...answers,
      [label]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const customAnswers = (event.registrationFields || []).map(
        (field) => ({
          fieldLabel: field.label,
          value: answers[field.label] ?? ""
        })
      );

     const response = await API.post(`/registrations/${id}`, {
  ...participant,
  ticketCategory,
  customAnswers
});
      setSuccess(
        `Registration successful! Your Registration ID is ${response.data.registration.registrationId}`
      );

      setParticipant({
        participantName: "",
        email: "",
        phone: ""
      });

      setAnswers({});
      setTicketCategory("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed."
      );
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress />
      </Box>
    );
  }

  if (!event) {
    return (
      <Container sx={{ py: 5 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  const renderCustomField = (field) => {
    const value = answers[field.label] ?? "";

    switch (field.type) {
      case "textarea":
        return (
          <TextField
            fullWidth
            multiline
            rows={3}
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          />
        );

      case "dropdown":
        return (
          <TextField
            fullWidth
            select
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          >
            {field.options.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        );

      case "radio":
        return (
          <Box>
            <Typography>{field.label}</Typography>
            <RadioGroup
              value={value}
              onChange={(e) =>
                handleAnswerChange(field.label, e.target.value)
              }
            >
              {field.options.map((option) => (
                <FormControlLabel
                  key={option}
                  value={option}
                  control={<Radio />}
                  label={option}
                />
              ))}
            </RadioGroup>
          </Box>
        );

      case "checkbox":
        return (
          <Box>
            <Typography>{field.label}</Typography>
            {field.options.map((option) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={(Array.isArray(value) ? value : []).includes(option)}
                    onChange={(e) => {
                      const current = Array.isArray(value) ? value : [];
                      const updated = e.target.checked
                        ? [...current, option]
                        : current.filter((item) => item !== option);

                      handleAnswerChange(field.label, updated);
                    }}
                  />
                }
                label={option}
              />
            ))}
          </Box>
        );

      case "email":
        return (
          <TextField
            fullWidth
            type="email"
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          />
        );

      case "phone":
        return (
          <TextField
            fullWidth
            type="tel"
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          />
        );

      case "number":
        return (
          <TextField
            fullWidth
            type="number"
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          />
        );

      case "date":
        return (
          <TextField
            fullWidth
            type="date"
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
            slotProps={{ inputLabel: { shrink: true } }}
          />
        );

      default:
        return (
          <TextField
            fullWidth
            label={field.label}
            required={field.required}
            value={value}
            onChange={(e) =>
              handleAnswerChange(field.label, e.target.value)
            }
          />
        );
    }
  };

  const renderLandingSection = (section) => {
  switch (section) {
    case "about":
      return event.sectionVisibility?.about !== false && (
        <Box key="about" sx={{ mt: 3 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
            About This Event
          </Typography>
          <Typography sx={{ mt: 1 }}>{event.description}</Typography>
        </Box>
      );

    case "highlights":
      return event.sectionVisibility?.highlights !== false &&
        event.highlights?.length > 0 && (
          <Box key="highlights" sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Event Highlights
            </Typography>
            {event.highlights.map((item, index) => (
              <Typography key={index} sx={{ mt: 1 }}>• {item}</Typography>
            ))}
          </Box>
        );

    case "schedule":
      return event.sectionVisibility?.schedule !== false &&
        event.schedule?.length > 0 && (
          <Box key="schedule" sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Event Schedule
            </Typography>
            {event.schedule.map((item, index) => (
              <Typography key={index} sx={{ mt: 1 }}>• {item}</Typography>
            ))}
          </Box>
        );

    case "speakers":
      return event.sectionVisibility?.speakers !== false &&
        event.speakers?.length > 0 && (
          <Box key="speakers" sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Speakers
            </Typography>
            {event.speakers.map((item, index) => (
              <Typography key={index} sx={{ mt: 1 }}>• {item}</Typography>
            ))}
          </Box>
        );

    case "sponsors":
      return event.sectionVisibility?.sponsors !== false &&
        event.sponsors?.length > 0 && (
          <Box key="sponsors" sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Sponsors
            </Typography>
            {event.sponsors.map((item, index) => (
              <Typography key={index} sx={{ mt: 1 }}>• {item}</Typography>
            ))}
          </Box>
        );

    case "faqs":
      return event.sectionVisibility?.faqs !== false &&
        event.faqs?.length > 0 && (
          <Box key="faqs" sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Frequently Asked Questions
            </Typography>
            {event.faqs.map((faq, index) => (
              <Box key={index} sx={{ mt: 2 }}>
                <Typography fontWeight="bold">{faq.question}</Typography>
                <Typography color="text.secondary">{faq.answer}</Typography>
              </Box>
            ))}
          </Box>
        );

    case "contact":
      return event.sectionVisibility?.contact !== false &&
        event.contactEmail && (
          <Box key="contact" sx={{ mt: 4 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ color: event.themeColor || "#1976d2" }}>
              Contact Information
            </Typography>
            <Typography>{event.contactEmail}</Typography>
          </Box>
        );

    default:
      return null;
  }
};
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
    <Paper
  elevation={3}
  sx={{
    p: 4,
    borderRadius: 3,
    borderTop: `6px solid ${event.themeColor || "#1976d2"}`
  }}
>
        {event.bannerImage && (
          <Box
            component="img"
            src={event.bannerImage}
            alt={event.title}
            sx={{
              width: "100%",
              maxHeight: 300,
              objectFit: "cover",
              borderRadius: 2,
              mb: 3
            }}
          />
        )}

        <Typography
  variant="h4"
  fontWeight="bold"
  sx={{ color: event.themeColor || "#1976d2" }}
>
  {event.title}
</Typography>

        <Typography color="primary" sx={{ mt: 1 }}>
          {event.category}
        </Typography>

     {(event.sectionOrder || [
  "about",
  "highlights",
  "schedule",
  "speakers",
  "sponsors",
  "faqs",
  "contact"
]).map((section) => renderLandingSection(section))}

        <Typography
  variant="h5"
  fontWeight="bold"
  sx={{
    mt: 4,
    mb: 2,
    color: event.themeColor || "#1976d2"
  }}
>
  Register for this Event
</Typography>
        

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
            {event.ticketCategories?.length > 0 && (
  <TextField
    fullWidth
    select
    label="Select Ticket Category"
    value={ticketCategory}
    onChange={(e) => setTicketCategory(e.target.value)}
    required
    margin="normal"
  >
    <MenuItem value="">Select a category</MenuItem>
    {event.ticketCategories.map((ticket) => (
  <MenuItem
    key={ticket._id || ticket.name}
    value={ticket.name}
    disabled={ticket.remainingQuantity <= 0}
  >
    {ticket.name} - ₹{ticket.price} ({ticket.remainingQuantity} remaining)
  </MenuItem>
))}
  </TextField>
)}
          <TextField
            fullWidth
            label="Full Name"
            name="participantName"
            value={participant.participantName}
            onChange={handleParticipantChange}
            required
            margin="normal"
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            value={participant.email}
            onChange={handleParticipantChange}
            required
            margin="normal"
          />

          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={participant.phone}
            onChange={handleParticipantChange}
            required
            margin="normal"
          />

          {(event.registrationFields || []).map((field) => (
            <Box key={field._id || field.label} sx={{ mt: 3 }}>
              {renderCustomField(field)}
            </Box>
          ))}

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            sx={{ mt: 4, py: 1.5 }}
          >
            Submit Registration
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default EventDetails;
