from sqlmodel import Session, select
from .models import User, Task
from .security import hash_password

def get_user_by_email(session: Session, email: str):
    return session.exec(select(User).where(User.email == email)).first()

def get_user(session: Session, user_id: int):
    return session.get(User, user_id)

def create_user(session: Session, name: str, email: str, password: str, role: str = "user"):
    hashed = hash_password(password)
    user = User(name=name, email=email, hashed_password=hashed, role=role)
    session.add(user); session.commit(); session.refresh(user)
    return user

def list_users(session: Session):
    return session.exec(select(User)).all()

def update_user(session: Session, user_id: int, **data):
    user = get_user(session, user_id)
    if not user: return None
    for k, v in data.items():
        if k == "password":
            setattr(user, "hashed_password", hash_password(v))
        elif hasattr(user, k):
            setattr(user, k, v)
    session.add(user); session.commit(); session.refresh(user)
    return user

def delete_user(session: Session, user_id: int):
    user = get_user(session, user_id)
    if not user: return False
    session.delete(user); session.commit(); return True

# Tasks
def create_task(session: Session, title: str, description: str, assigned_to: int, created_by: int, status: str = "pending"):
    task = Task(title=title, description=description, assigned_to=assigned_to, created_by=created_by, status=status)
    session.add(task); session.commit(); session.refresh(task)
    return task

def get_task(session: Session, task_id: int):
    return session.get(Task, task_id)

def update_task(session: Session, task_id: int, **data):
    task = get_task(session, task_id)
    if not task: return None
    for k, v in data.items():
        if hasattr(task, k):
            setattr(task, k, v)
    session.add(task); session.commit(); session.refresh(task)
    return task

def delete_task(session: Session, task_id: int):
    task = get_task(session, task_id)
    if not task: return False
    session.delete(task); session.commit(); return True

def list_tasks(session: Session):
    return session.exec(select(Task)).all()

def list_tasks_for_user(session: Session, user_id: int):
    return session.exec(select(Task).where(Task.assigned_to == user_id)).all()
