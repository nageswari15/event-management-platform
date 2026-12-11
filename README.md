# Event Management & Registration Platform

A full-stack web application that allows organizations to create, publish, and manage events while enabling participants to register online.

## Features

### Organization Authentication
- Organization registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- JWT token expiration after 24 hours.

### Event Management
- Create, edit, publish, and unpublish events.
- Delete events.
- Manage event details, dates, timings, venue, and capacity.
- Dashboard displaying event statistics and registration counts.
- Close event registrations.

### Landing Page Builder
- Customize event title, description, and highlights.
- Add banner images.
- Manage About, Schedule, Speakers, Sponsors, FAQs, and Contact sections.
- Show or hide sections.
- Reorder sections.
- Customize the landing page theme color.
- Preview the landing page before publishing.

### Registration Form Builder
- Create dynamic registration fields.
- Support text, long text, email, phone, number, dropdown, radio, checkbox, and date fields.
- Configure required and optional fields.
- Validate participant information.

### Ticket Management
- Create multiple ticket categories.
- Configure ticket prices and quantities.
- Track remaining seats.
- Prevent registrations when ticket categories are sold out.
- Enforce registration deadlines.

### Participant Management
- Register participants through public event pages.
- Generate unique registration IDs.
- Store participant details and ticket categories.
- View and search participant records.
- Export participant details as CSV.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Material UI
- CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Tools**
- Git
- GitHub
- Postman
- Visual Studio Code

## Project Structure

```text
event-management-platform/
├── client/
│   ├── public/
│   └── src/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB database

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd event-management-platform
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Database Models

The application uses MongoDB with Mongoose.

- **Organization:** Stores organization name, email, phone number, and hashed password.
- **Event:** Stores event information, landing page configuration, ticket categories, registration fields, capacity, and publication status.
- **Registration:** Stores participant details, registration ID, selected ticket category, and custom form answers.

## Testing

The following functionality has been manually tested:

- Organization registration and login.
- Protected routes and authentication.
- Event creation, editing, publishing, and unpublishing.
- Landing page preview and section reordering.
- Public event viewing.
- Dynamic registration form validation.
- Participant registration.
- Participant search.
- CSV export.
- Ticket category availability and sold-out validation.
- Registration deadline validation.
- Closing event registrations.
- Event deletion.

## Known Limitations and Scope

- The optional Admin Panel (bonus module) is not included.
- Deployment and demo video are pending.
- Automated email confirmation is not included in the currently verified functionality.

## Environment Variables

Never commit the actual `.env` file or expose database credentials and JWT secrets.

Use `.env.example` as a reference when configuring the backend.

## Future Enhancements

- Admin dashboard.
- Automated email confirmations.
- Online payment integration.
- Cloud deployment.
- Additional landing page templates.

## Author

Developed as a full-stack Event Management & Registration Platform assignment.