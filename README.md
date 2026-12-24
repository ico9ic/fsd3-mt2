# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack web application built for the **Full Stack Development – MT2 Practical Examination** that enables students to submit campus facility complaints and track or manage their resolution status.

**Student Name:** ANSH SHARMA  
**Roll Number:** `2500320100227`

## Technology Stack

- **Frontend:** React.js (Vite), React Router, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (`CampusComplaintDB` / `complaints` collection) with Mongoose
- **Testing:** Node.js built-in test runner (`node --test`)
- **Deployment:** Render (`render.yaml` blueprint included)

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── test/
│   │   └── api.test.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
├── render.yaml
└── README.md
```

## Features

- **Dashboard (`/`):** Displays Total, Pending, In Progress, and Resolved complaint counts from MongoDB with a visual status distribution bar.
- **Submit Complaint (`/submit`):** Validated form with fields for `studentName`, `rollNumber`, `email`, `category` (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`), `location`, and `description`. Every new complaint starts with status `Pending`.
- **All Complaints (`/complaints`):** Search by roll number (case-insensitive), filter by category and status, quick status updates (`In Progress` / `Resolved`), and delete complaints.
- **Complaint Details (`/complaints/:id`):** Complete complaint details with timestamps (`createdAt` / `updatedAt`), status selector, inline detail editing, and delete action.
- **Persistent Footer:** Displays `ANSH SHARMA · Roll No: 2500320100227` on all frontend pages.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/complaints` | Submit a new complaint (status forced to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=&category=&status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details and/or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get complaint statistics (`total`, `pending`, `inProgress`, `resolved`) |
| `GET` | `/api/health` | Service health check |

### Example Request Payload (`POST /api/complaints`)

```json
{
  "studentName": "ANSH SHARMA",
  "rollNumber": "2500320100227",
  "email": "ansh@campus.edu",
  "category": "Laboratory",
  "location": "Lab 301",
  "description": "Projector is not turning on during practical class."
}
```

### Example Response (`GET /api/dashboard`)

```json
{
  "total": 4,
  "pending": 2,
  "inProgress": 1,
  "resolved": 1
}
```

## Database Schema (`CampusComplaintDB.complaints`)

| Field | Type | Validation / Default |
| :--- | :--- | :--- |
| `studentName` | `String` | Required, trimmed, 2–100 chars |
| `rollNumber` | `String` | Required, trimmed, 2–40 chars |
| `email` | `String` | Required, trimmed, lowercase, email format |
| `category` | `String` | Required, enum (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`) |
| `location` | `String` | Required, trimmed, 2–150 chars |
| `description` | `String` | Required, trimmed, 10–1000 chars |
| `status` | `String` | Enum (`Pending`, `In Progress`, `Resolved`), default `Pending` |
| `createdAt` / `updatedAt` | `Date` | Automatically managed via `timestamps: true` |

## Local Setup & Execution

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Update MONGO_URI in .env with your local MongoDB or MongoDB Atlas URI
npm run dev
```

The backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Optional: VITE_API_BASE_URL defaults to /api via the Vite dev proxy
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Verification & Testing

```bash
# Backend schema & route tests (12 tests, no DB required)
cd backend && npm test

# Frontend production build verification
cd frontend && npm run build
```

## Environment Variables

### `backend/.env`
- `PORT` — Server port (default: `5000`)
- `MONGO_URI` — MongoDB connection string (connects to database `CampusComplaintDB`)
- `CLIENT_URL` — Allowed CORS origin(s), comma-separated (e.g., `http://localhost:5173`)

### `frontend/.env`
- `VITE_API_BASE_URL` — Backend API base URL (e.g., `http://localhost:5000/api`)

## Deployment (Render)

A [render.yaml](render.yaml) blueprint is included for deploying both services:

- **Backend (Web Service):** Root directory `backend`, Build `npm install`, Start `npm start`, Health Check `/api/health`. Set `MONGO_URI` and `CLIENT_URL`.
- **Frontend (Static Site):** Root directory `frontend`, Build `npm install && npm run build`, Publish directory `dist`. Set `VITE_API_BASE_URL` to your deployed backend URL ending in `/api`. SPA routing is handled by `/* -> /index.html` (`frontend/public/_redirects` and `render.yaml`).
