# Event Management & Registration Platform

A full-stack web application that allows organizations to create, customize, publish, and manage events. Participants can browse public events and register using dynamic registration forms.

## Tech Stack

**Frontend**
- React.js
- Vite
- Material UI
- Axios
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Features

### Organization
- Organization signup and login
- Secure password hashing
- JWT-based authentication
- Protected dashboard

### Event Management
- Create, edit, publish, unpublish, and delete events
- Manage event details, dates, venue, and capacity
- Create multiple ticket categories with pricing and quantities
- Track event registration counts

### Landing Page Builder
- Customize event title, description, and highlights
- Add schedule, speakers, sponsors, FAQs, and contact details
- Show or hide landing page sections
- Reorder sections
- Customize theme color
- Preview the landing page before creating an event

### Registration
- Public event pages
- Dynamic registration forms
- Support for text, long text, email, phone, number, dropdown, radio, checkbox, and date fields
- Required field validation
- Ticket category selection
- Unique registration ID generation
- Remaining ticket availability tracking

### Participant Management
- View registered participants
- Search participant details
- View ticket categories
- Export participant details as CSV

## Project Structure

```text
event-management-platform/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd event-management-platform
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend URL displayed in the terminal, usually:

`http://localhost:5173`

Backend runs on:

`http://localhost:5000`

## Database Models

- **Organization:** Stores organization details and authentication information.
- **Event:** Stores event details, landing page content, section visibility and order, ticket categories, registration fields, capacity, and publishing status.
- **Registration:** Stores participant details, ticket category, custom answers, and unique registration ID.

## Testing

1. Register a new organization account.
2. Log in and create an event.
3. Configure ticket categories