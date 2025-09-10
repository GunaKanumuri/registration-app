# Simple Registration App

A foundational full-stack project that allows user registration with a React front-end, Node.js/Express backend, and Supabase for data storage. This app includes API endpoints to check username availability, register users securely (with password hashing), and issues JWT tokens upon successful registration.

---

##  Features

- **React** (Create React App) for a simple user interface.
- **Express** (Node.js) backend for API logic.
- **Supabase** (PostgreSQL) for data persistence.
- **bcrypt** for secure password hashing.
- **jsonwebtoken (JWT)** for token-based authentication.

---

##  Prerequisites

Ensure you have the following installed:
- [Node.js (LTS version)](https://nodejs.org)
- [Git](https://git-scm.com)
- A [Supabase](https://supabase.com) account with a created project

---

##  Project Structure

simple-app/
├── backend/
│ ├── index.js (or server.js)
│ └── .env ─ Contains sensitive keys (not committed)
|
└── frontend/
└── src/
└── App.js ─ React signup form

yaml

1) Frontend
npx create-react-app frontend
cd frontend
npm start

Opens at http://localhost:3000
 (default CRA port).

2) Backend
mkdir backend
cd backend
npm init -y
Install required packages:
bashnpm install express cors @supabase/supabase-js bcrypt jsonwebtoken dotenv
npm install -D nodemon

API available at http://localhost:5000
