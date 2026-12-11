
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const organization = JSON.parse(
    localStorage.getItem("organization") || "{}"
  );

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await API.get("/events");
        setEvents(response.data.events || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load events"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handlePublish = async (eventId) => {
  try {
    await API.patch(`/events/${eventId}/publish`);

    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event._id === eventId
          ? { ...event, status: "published" }
          : event
      )
    );
  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to publish event"
    );
  }
};

const handleUnpublish = async (eventId) => {
  try {
    await API.put(`/events/${eventId}`, {
      status: "draft"
    });

    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event._id === eventId
          ? { ...event, status: "draft" }
          : event
      )
    );
  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to unpublish event"
    );
  }
};

const handleCloseRegistrations = async (eventId) => {
  try {
    await API.put(`/events/${eventId}`, {
      registrationsClosed: true
    });

    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event._id === eventId
          ? { ...event, registrationsClosed: true }
          : event
      )
    );
  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to close registrations"
    );
  }
};

const handleDelete = async (eventId) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmed) return;

  try {
    await API.delete(`/events/${eventId}`);

    setEvents((previousEvents) =>
      previousEvents.filter((event) => event._id !== eventId)
    );
  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to delete event"
    );
  }
};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("organization");
    navigate("/login");
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Dashboard
          </Typography>
          <Typography color="text.secondary">
            Welcome, {organization.organizationName || "Organization"}
          </Typography>
        </Box>

        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography color="text.secondary">
                Total Events
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {events.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography color="text.secondary">
                Published Events
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {events.filter((event) => event.status === "published").length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight="bold">
          My Events
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/create-event")}
        >
          Create Event
        </Button>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" py={5}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : events.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography>No events created yet.</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Create your first event to get started.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {events.map((event) => (
            <Grid item xs={12} sm={6} md={4} key={event._id}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {event.title}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {event.category}
                  </Typography>

                  <Typography sx={{ mt: 1 }}>
                    Date: {new Date(event.eventDate).toLocaleDateString()}
                  </Typography>

                  <Typography>
                    Venue: {event.venue}
                  </Typography>

                  <Typography sx={{ mt: 1, fontWeight: "bold" }}>
  Total Registrations: {event.registrationCount ?? 0}
</Typography>

                  <Typography sx={{ mt: 1 }}>
                    Status: {event.status}
                  </Typography>
                  {event.status === "published" && (
  <Button
    variant="outlined"
    fullWidth
    sx={{ mt: 2 }}
    onClick={() =>
      navigate(`/events/${event._id}/participants`)
    }
  >
    Manage Participants
  </Button>
)}
{event.status === "published" && (
  <Button
    variant="contained"
    color="warning"
    fullWidth
    sx={{ mt: 2 }}
    onClick={() => handleUnpublish(event._id)}
  >
    Unpublish Event
  </Button>
)}
{event.status === "published" && !event.registrationsClosed && (
  <Button
    variant="contained"
    color="error"
    fullWidth
    sx={{ mt: 2 }}
    onClick={() => handleCloseRegistrations(event._id)}
  >
    Close Registrations
  </Button>
)}

{event.registrationsClosed && (
  <Typography color="error" sx={{ mt: 2, textAlign: "center" }}>
    Registrations Closed
  </Typography>
)}

                  {event.status === "draft" && (
  <Button
    variant="contained"
    color="success"
    fullWidth
    sx={{ mt: 2 }}
    onClick={() => handlePublish(event._id)}
  >
    Publish Event
  </Button>
)}
<Button
  variant="outlined"
  color="primary"
  fullWidth
  sx={{ mt: 2 }}
  onClick={() => navigate(`/edit-event/${event._id}`)}
>
  Edit Event
</Button>
<Button
  variant="outlined"
  color="error"
  fullWidth
  sx={{ mt: 2 }}
  onClick={() => handleDelete(event._id)}
>
  Delete Event
</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Dashboard;
