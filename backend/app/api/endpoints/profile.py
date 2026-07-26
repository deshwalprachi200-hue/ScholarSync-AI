from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import User, StudentProfile
from app.schemas.schemas import StudentProfileCreate, StudentProfileOut
from app.api.endpoints.auth import get_current_user

router = APIRouter()

def extract_user(authorization: str, db: Session) -> User:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token header")
    token = authorization.split(" ")[1]
    return get_current_user(token, db)

@router.get("", response_model=StudentProfileOut)
def get_profile(authorization: str = Header(None), db: Session = Depends(get_db)):
    user = extract_user(authorization, db)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile

@router.put("", response_model=StudentProfileOut)
def update_profile(profile_in: StudentProfileCreate, authorization: str = Header(None), db: Session = Depends(get_db)):
    user = extract_user(authorization, db)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)

    for field, val in profile_in.dict(exclude_unset=True).items():
        setattr(profile, field, val)

    db.commit()
    db.refresh(profile)
    return profile
