
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  CircularProgress,
  Alert,
  Box
} from "@mui/material";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Participants() {
  const { eventId } = useParams();

  const [participants, setParticipants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const response = await API.get(
          `/registrations/${eventId}`
        );
console.log("Participants API response:", response.data);
        setParticipants(response.data.registrations || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load participants."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, [eventId]);

  const handleExport = async () => {
    try {
      const response = await API.get(
        `/registrations/${eventId}/export`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: "text/csv" })
      );

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "participants.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError("Failed to export participants.");
    }
  };

  const filteredParticipants = participants.filter((participant) => {
  const searchText = search.toLowerCase();

  return (
    participant.participantName.toLowerCase().includes(searchText) ||
    participant.email.toLowerCase().includes(searchText) ||
    participant.phone.toLowerCase().includes(searchText) ||
    participant.registrationId.toLowerCase().includes(searchText)
  );
});

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Event Participants
      </Typography>

      <Typography color="text.secondary" mb={3}>
        View and manage registered participants.
      </Typography>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          gap={2}
          flexWrap="wrap"
          mb={3}
        >
          <Typography variant="h6">
            Total Participants: {filteredParticipants.length}
          </Typography>

          <Button
            variant="contained"
            color="success"
            onClick={handleExport}
          >
            Export CSV
          </Button>
        </Box>

        <TextField
          fullWidth
          label="Search by name, email or phone"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3 }}
        />

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : filteredParticipants.length === 0 ? (
          <Typography color="text.secondary">
            No participants found.
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                 <TableCell>Registration ID</TableCell>
<TableCell>Participant Name</TableCell>
<TableCell>Email</TableCell>
<TableCell>Phone</TableCell>
<TableCell>Ticket Category</TableCell>
<TableCell>Registration Date</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredParticipants.map((participant) => (
                  <TableRow key={participant._id}>
                    <TableCell>{participant.registrationId}</TableCell>
<TableCell>{participant.participantName}</TableCell>
<TableCell>{participant.email}</TableCell>
<TableCell>{participant.phone}</TableCell>
<TableCell>{participant.ticketCategory || "General"}</TableCell>
<TableCell>
  {new Date(
    participant.createdAt
  ).toLocaleDateString()}
</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Container>
  );
}

export default Participants;
