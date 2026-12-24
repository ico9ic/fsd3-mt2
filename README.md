# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack web application built for the **Full Stack Development – MT2 Practical Examination** that enables students to submit campus facility complaints and track or manage their resolution status.

## Technology Stack

- **Frontend:** React.js (Vite), React Router, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (`CampusComplaintDB` / `complaints` collection) with Mongoose

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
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
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Features

- **Dashboard (`/`):** Displays Total, Pending, In Progress, and Resolved complaint counts from MongoDB with a visual status distribution bar.
- **Submit Complaint (`/submit`):** Validated form with fields for student name, roll number, email, category (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`), location, and description. New complaints default to `Pending`.
- **All Complaints (`/complaints`):** Search by roll number, filter by category and status, quick status updates (`In Progress` / `Resolved`), and delete complaints.
- **Complaint Details (`/complaints/:id`):** Complete complaint details with timestamps, status selector, inline detail editing, and delete action.
- **Persistent Footer:** Shown on all frontend pages (update `STUDENT_NAME` and `STUDENT_ROLL_NUMBER` in `frontend/src/App.jsx`).

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/complaints` | Submit a new complaint (status defaults to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=&category=&status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details and/or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get complaint statistics (`total`, `pending`, `inProgress`, `resolved`) |
| `GET` | `/api/health` | Service health check |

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

## Environment Variables

### `backend/.env`
- `PORT` — Server port (default: `5000`)
- `MONGO_URI` — MongoDB connection string (connects to database `CampusComplaintDB`)
- `CLIENT_URL` — Allowed CORS origin(s), comma-separated (e.g., `http://localhost:5173`)

### `frontend/.env`
- `VITE_API_BASE_URL` — Backend API base URL (e.g., `http://localhost:5000/api`)

## Deployment (Render)

- **Backend (Web Service):** Root directory `backend`, Build `npm install`, Start `npm start`, set `MONGO_URI` and `CLIENT_URL`.
- **Frontend (Static Site):** Root directory `frontend`, Build `npm install && npm run build`, Publish directory `dist`, set `VITE_API_BASE_URL` to your deployed backend URL ending in `/api`. Add a rewrite rule `/*` → `/index.html` for React Router SPA routes.
