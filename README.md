# Migration Works Portal

A full-stack application for helping migrant workers find local small jobs.

## Stack

- Frontend: React, TypeScript, Tailwind CSS, Vite
- Backend: Node.js, Express, TypeScript
- Database: MongoDB

## Project Structure

- `frontend` - Routed React application with premium light UI and working pages
- `backend` - Express API with MongoDB integration and mock fallback support

## Frontend Page Flow

- `/login` - Login page with username, mobile number, Google login button, and language selection
- `/dashboard` - Main dashboard with registration and activity overview
- `/people` - Worker registration and list page
- `/managers` - Manager registration and list page
- `/jobs` - Separate job listing and creation page
- `/locations` - Separate location insights page
- `/salary` - Separate salary information page

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

## Run Backend

```bash
cd backend
npm install
npm run dev
```

## Environment

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/migrationworks
USE_MOCK_DATA=false
```

Use `USE_MOCK_DATA=true` if MongoDB is not ready yet.

## Current Features

- Separate login and dashboard pages
- Dedicated pages for people, managers, jobs, locations, and salary
- Premium light design system with reusable layout and UI components
- MongoDB-ready Express API for auth, dashboard summary, jobs, registrations, locations, and salary
- Mock fallback mode for local development when MongoDB is unavailable
