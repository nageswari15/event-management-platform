import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import PublicEvents from "./pages/PublicEvents";
import EventDetails from "./pages/EventDetails";
import Participants from "./pages/Participants";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/events" element={<PublicEvents />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/edit-event/:id" element={<CreateEvent />} />
        <Route
  path="/events/:eventId/participants"
  element={<Participants />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;