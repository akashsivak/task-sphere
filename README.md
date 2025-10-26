# TaskSphere – Take Home Assessment

This repository contains my implementation for the TaskSphere assignment.  
While I wasn’t able to complete all the required functionality within the given time, I focused on setting up a clean, modular structure for both frontend and backend to demonstrate my understanding of a full-stack application workflow.

---

## 🧱 Project Overview

### Frontend (React + TypeScript)
- Set up with Vite + React + TypeScript.
- Configured routing and authentication structure.
- Started working on login and dashboard pages.

### Backend (FastAPI + SQLite)
- Project structure created with routers, models, schemas, and JWT setup.
- User and Task models implemented.
- Authentication and CRUD endpoints partially completed.

---

## ⚙️ Next Steps (If given more time)
- Complete backend endpoints and connect with the frontend.
- Implement full CRUD operations and role-based restrictions.
- Integrate frontend forms with backend APIs.
- Add better UI feedback and error handling.

---

## 💡 Learnings
This project gave me hands-on experience with:
- Structuring a full-stack project from scratch.
- Designing REST APIs and integrating authentication (JWT).
- Using React Router, Context API, and state management.
- Understanding how to connect frontend and backend flows.

---

## 📎 Repository
GitHub: [https://github.com/akashsivak/task-sphere](https://github.com/akashsivak/task-sphere)

# TaskSphere - Mini Role-Based Task Manager

## Setup backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

Swagger UI: http://localhost:8000/docs

Test credentials:
- Admin: admin@task.com / Admin@123
- User: user@task.com / User@123

## Setup frontend
cd frontend
npm install
npm run dev

Default frontend expects backend at http://localhost:8000 (set VITE_API_URL to change)
