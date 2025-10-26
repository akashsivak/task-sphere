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
