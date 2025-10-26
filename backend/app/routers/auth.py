from fastapi import APIRouter, Depends, HTTPException
from ..schemas import LoginIn
from ..crud import get_user_by_email
from ..security import verify_password, create_access_token
from ..deps import get_db
from sqlmodel import Session

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login")
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = get_user_by_email(db, data.email)
    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")
    if not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token(subject=str(user.id), role=user.role)
    return {"access_token": token, "token_type": "bearer", "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}
