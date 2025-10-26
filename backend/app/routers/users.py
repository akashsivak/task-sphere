from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from ..deps import get_db, require_admin
from ..crud import list_users, create_user, get_user, update_user, delete_user
from ..schemas import UserCreate, UserOut

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/", response_model=list[UserOut])
def users_list(db: Session = Depends(get_db), admin=Depends(require_admin)):
    return list_users(db)

@router.post("/", response_model=UserOut)
def create(db: Session = Depends(get_db), payload: UserCreate = None, admin = Depends(require_admin)):
    return create_user(db, payload.name, payload.email, payload.password, payload.role or "user")

@router.get("/{user_id}", response_model=UserOut)
def get_one(user_id: int, db: Session = Depends(get_db), admin=Depends(require_admin)):
    user = get_user(db, user_id)
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.put("/{user_id}", response_model=UserOut)
def edit(user_id: int, db: Session = Depends(get_db), payload: UserCreate = None, admin=Depends(require_admin)):
    user = update_user(db, user_id, name=payload.name, email=payload.email, password=payload.password, role=payload.role)
    if not user:
        raise HTTPException(404, "User not found")
    return user

@router.delete("/{user_id}")
def remove(user_id: int, db: Session = Depends(get_db), admin=Depends(require_admin)):
    ok = delete_user(db, user_id)
    if not ok:
        raise HTTPException(404, "User not found")
    return {"ok": True}
