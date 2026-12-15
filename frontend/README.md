# EduShield AI

EduShield AI is a role-based student monitoring and support platform designed to help educational institutions track student academics, identify students who may need additional support, and coordinate counseling activities.

The application provides separate dashboards for **students, counselors, and administrators**. It combines attendance and CGPA-based risk assessment with student records, counseling sessions, notifications, and institutional analytics.

> **Note:** The current risk engine in the backend uses a rule-based calculation based on attendance and CGPA. The project includes AI-oriented assessment features and interfaces, but this README does not claim that a trained machine-learning model is being used.

## Features

### Student
- Personal dashboard with attendance, CGPA, account status, and latest risk level.
- Risk assessment details and assessment history.
- Academic and attendance information.
- Notifications and counseling-session information.
- Profile and account settings.

### Counselor
- Dashboard showing student information and risk distribution.
- View students and identify those requiring attention.
- Run risk assessments for all students.
- View counseling sessions and attendance-related summaries.
- Manage profile and settings.

### Administrator
- Overview of students, counselors, departments, reports, and risk assessments.
- Create student and counselor accounts.
- Create departments.
- Generate and view reports.
- Run assessments for all students.
- View institutional and department-level analytics.
- Manage profile and settings.

### Platform
- Role-based access control for student, counselor, and admin routes.
- JWT-based authentication.
- MongoDB data storage through Mongoose.
- REST API built with Express.
- Dashboard charts and reusable UI components.
- Light/dark theme support (where implemented in the interface).

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router |
| Styling and UI | CSS, React Icons, Poppins |
| Charts | Chart.js, react-chartjs-2 |
| HTTP requests | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Middleware / configuration | CORS, dotenv |

## Project Structure

```text
EduShield AI/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Layout, authentication, charts, UI and landing components
│   │   ├── data/             # Dashboard and application data modules
│   │   ├── hooks/            # Authentication and role-specific hooks
│   │   ├── pages/            # Student, counselor, admin and public pages
│   │   ├── services/         # API and feature-specific service functions
│   │   ├── utils/            # Constants, formatters, helpers and validators
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── config/           # Database connection
    │   ├── controllers/      # Request handlers
    │   ├── middleware/       # Authentication and authorization
    │   ├── models/           # Mongoose models
    │   ├── routes/           # REST API routes
    │   ├── scripts/          # Database seed script
    │   └── utils/            # Token and risk calculation utilities
    ├── server.js
    └── package.json
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (a current LTS version is recommended)
- npm (included with Node.js)
- MongoDB running locally, or a MongoDB Atlas database
- Git (optional, for cloning the repository)

## Getting Started

### 1. Get the project

Clone the repository or extract the project ZIP file. Open a terminal in the project directory.

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/edushield_ai
JWT_SECRET=replace_with_a_long_random_secret
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

**Important:** Keep `.env` private. Do not commit database credentials, JWT secrets, or other environment variables to Git.

### 3. Seed sample data (optional)

The backend includes a seed script that creates a sample department and one account for each role.

Run it from the `backend` directory:

```bash
node src/scripts/seed.js
```

The seed script uses the following demo accounts:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@edushield.ai` | `admin123` |
| Counselor | `meera.kapoor@edushield.ai` | `counselor123` |
| Student | `rahul.sharma@example.com` | `student123` |

These are development/demo credentials only. Change or remove them before deploying the application or exposing it to other users. The seed script resets the password of these seeded accounts when run again.

### 4. Start the backend

From the `backend` directory:

```bash
npm run dev
```

The development server uses port `5000` by default. You can also start it without nodemon:

```bash
npm start
```

The backend root endpoint is:

```text
http://localhost:5000/
```

### 5. Start the frontend

Open a **second terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local frontend URL in the terminal (normally `http://localhost:5173/`). Open that URL in your browser.

The frontend API client currently targets:

```text
http://localhost:5000/api
```

If you change the backend host or port, update the Axios base URL in `frontend/src/services/api.js` accordingly.

## Available Scripts

### Frontend (`frontend/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Backend (`backend/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the API using nodemon |
| `npm start` | Start the API using Node.js |

## API Overview

The backend exposes REST API route groups under `/api`:

| Base path | Purpose |
|---|---|
| `/api/health` | Health-check routes |
| `/api/auth` | Authentication |
| `/api/students` | Student records and operations |
| `/api/counselors` | Counselor records and operations |
| `/api/risk-assessments` | Risk assessment records |
| `/api/counseling-sessions` | Counseling session operations |
| `/api/notifications` | Notifications |
| `/api/reports` | Reports |
| `/api/profile` | User profile operations |
| `/api/ai` | Risk assessment actions |
| `/api/departments` | Department operations |

Most protected endpoints require a JWT access token in the request header:

```http
Authorization: Bearer <your_token>
```

The exact endpoints, request bodies, and permissions are defined in the route and controller files under `backend/src/`.

## Risk Assessment Logic

The current backend risk engine calculates a risk score using two indicators:

- Attendance risk: **60% weight**
- Academic (CGPA) risk: **40% weight**

The combined score is mapped to a risk level. The engine also returns component risk values, a confidence label based on available attendance/CGPA data, insights, and suggested recommendations.

The calculation is intended as an indicator to support review. It should not be treated as a clinical, psychological, or definitive judgment about a student. Human review and institutional policies should guide any follow-up action.

## Troubleshooting

- **MongoDB connection error:** Check that MongoDB is running and that `MONGODB_URI` is correct.
- **Authentication/token errors:** Confirm that the backend is running, the JWT secret is configured, and you are signed in with a valid account.
- **Frontend cannot reach the API:** Check that the backend is running on port `5000` and that `frontend/src/services/api.js` has the correct base URL.
- **Port already in use:** Stop the process using the port or set another backend `PORT` in `.env` and update the frontend API base URL.
- **No sample users/data:** Run the seed script after configuring the database.

## Security and Deployment Notes

This project is provided as an application development/demo codebase. Before production use:

- Replace all demo credentials and use strong, private secrets.
- Configure restricted CORS origins instead of allowing every origin.
- Use HTTPS and secure deployment configuration.
- Review authorization rules and validate all incoming data.
- Protect student information and follow applicable privacy and institutional requirements.
- Do not expose real student records in public repositories or demo environments.

## Contributing

1. Fork or clone the repository.
2. Create a branch for your change.
3. Make and test your changes.
4. Run the frontend lint/build checks where applicable.
5. Submit a pull request with a clear description.

## License

No license file was present in the supplied project archive. Add a `LICENSE` file before distributing or reusing the project under an open-source license.
