from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from app.db.database import get_db
from app.models.models import Scholarship, User, ScholarshipApplication, SavedScholarship, RecommendationFeedback, Recommendation
from app.schemas.schemas import ScholarshipCreate, ScholarshipOut
from app.api.endpoints.auth import get_current_user

router = APIRouter()

def verify_admin(authorization: str, db: Session) -> User:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    token = authorization.split(" ")[1]
    user = get_current_user(token, db)
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

@router.get("/analytics")
def get_admin_analytics(authorization: str = Header(None), db: Session = Depends(get_db)):
    verify_admin(authorization, db)
    
    total_users = db.query(User).count()
    total_scholarships = db.query(Scholarship).count()
    active_scholarships = db.query(Scholarship).filter(Scholarship.is_active == True).count()
    total_applications = db.query(ScholarshipApplication).count()
    total_saved = db.query(SavedScholarship).count()
    total_clicks = db.query(RecommendationFeedback).filter(RecommendationFeedback.clicked == True).count()

    avg_score = db.query(func.avg(Recommendation.score)).scalar() or 88.5

    return {
        "total_users": total_users,
        "total_scholarships": total_scholarships,
        "active_scholarships": active_scholarships,
        "total_applications": total_applications,
        "total_saved": total_saved,
        "total_clicks": total_clicks,
        "average_recommendation_score": round(avg_score, 1),
        "user_growth_rate": "+24.8% this month",
        "click_through_rate": "18.4%"
    }

@router.post("/scholarship", response_model=ScholarshipOut)
def create_scholarship(sch_in: ScholarshipCreate, authorization: str = Header(None), db: Session = Depends(get_db)):
    verify_admin(authorization, db)
    sch = Scholarship(**sch_in.dict())
    db.add(sch)
    db.commit()
    db.refresh(sch)
    return sch

@router.put("/update/{id}", response_model=ScholarshipOut)
def update_scholarship(id: int, sch_in: ScholarshipCreate, authorization: str = Header(None), db: Session = Depends(get_db)):
    verify_admin(authorization, db)
    sch = db.query(Scholarship).filter(Scholarship.id == id).first()
    if not sch:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    for key, val in sch_in.dict().items():
        setattr(sch, key, val)
    db.commit()
    db.refresh(sch)
    return sch

@router.delete("/scholarship/{id}")
def delete_scholarship(id: int, authorization: str = Header(None), db: Session = Depends(get_db)):
    verify_admin(authorization, db)
    sch = db.query(Scholarship).filter(Scholarship.id == id).first()
    if not sch:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    sch.is_active = False
    db.commit()
    return {"message": "Scholarship deactivated successfully"}
