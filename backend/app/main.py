from fastapi import FastAPI
from .db import init_db, engine
from .routers import auth, users, tasks
from .crud import create_user
import os

app = FastAPI(title="TaskSphere API")
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(tasks.router)

@app.on_event("startup")
def on_start():
    init_db()
    # seed admin/user if not exist
    from .db import get_session
    from sqlmodel import Session, select
    with Session(engine) as session:
        from .crud import get_user_by_email
        if not get_user_by_email(session, "admin@task.com"):
            create_user(session, "Admin", "admin@task.com", "Admin@123", role="admin")
        if not get_user_by_email(session, "user@task.com"):
            create_user(session, "User", "user@task.com", "User@123", role="user")
