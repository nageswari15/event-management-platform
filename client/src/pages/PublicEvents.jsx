
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  Box,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function PublicEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await API.get("/events/public");
        setEvents(response.data.events || []);
      } catch (err) {
        setError("Unable to load events.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Discover Events
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Find and register for exciting upcoming events.
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" py={5}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : events.length === 0 ? (
        <Typography>No published events available.</Typography>
      ) : (
        <Grid container spacing={3}>
          {events.map((event) => (
            <Grid item xs={12} sm={6} md={4} key={event._id}>
              <Card elevation={3}>
                {event.bannerImage && (
                  <Box
                    component="img"
                    src={event.bannerImage}
                    alt={event.title}
                    sx={{
                      width: "100%",
                      height: 180,
                      objectFit: "cover"
                    }}
                  />
                )}

                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {event.title}
                  </Typography>

                  <Typography color="primary" sx={{ mt: 1 }}>
                    {event.category}
                  </Typography>

                  <Typography sx={{ mt: 2 }}>
                    {event.description}
                  </Typography>

                  <Typography sx={{ mt: 1 }}>
                    Date: {new Date(event.eventDate).toLocaleDateString()}
                  </Typography>

                  <Typography>
                    Venue: {event.venue}
                  </Typography>

                  <Typography>
                    Capacity: {event.capacity}
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => navigate(`/events/${event._id}`)}
                  >
                    View Event
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default PublicEvents;
