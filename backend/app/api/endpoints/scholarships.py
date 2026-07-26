from fastapi import APIRouter, Depends, HTTPException, Header, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.models.models import Scholarship, SavedScholarship, ScholarshipApplication, User
from app.schemas.schemas import ScholarshipOut, SavedScholarshipOut, ScholarshipApplicationOut
from app.api.endpoints.auth import get_current_user

router = APIRouter()

def extract_user_optional(authorization: Optional[str], db: Session) -> Optional[User]:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    try:
        token = authorization.split(" ")[1]
        return get_current_user(token, db)
    except Exception:
        return None

@router.get("", response_model=List[ScholarshipOut])
def get_scholarships(
    category: Optional[str] = Query(None),
    course: Optional[str] = Query(None),
    min_amount: Optional[float] = Query(None),
    max_amount: Optional[float] = Query(None),
    search: Optional[str] = Query(None),
    limit: int = 100,
    db: Session = Depends(get_db)
):
    query = db.query(Scholarship).filter(Scholarship.is_active == True)

    if category and category.lower() != "all":
        query = query.filter(Scholarship.category.ilike(f"%{category}%"))
    if course and course.lower() != "all":
        query = query.filter(Scholarship.course.ilike(f"%{course}%"))
    if min_amount:
        query = query.filter(Scholarship.amount >= min_amount)
    if max_amount:
        query = query.filter(Scholarship.amount <= max_amount)
    if search:
        query = query.filter(
            (Scholarship.name.ilike(f"%{search}%")) |
            (Scholarship.provider.ilike(f"%{search}%")) |
            (Scholarship.description.ilike(f"%{search}%"))
        )

    return query.order_by(Scholarship.id.asc()).limit(limit).all()

@router.get("/{scholarship_id}", response_model=ScholarshipOut)
def get_scholarship(scholarship_id: int, db: Session = Depends(get_db)):
    scholarship = db.query(Scholarship).filter(Scholarship.id == scholarship_id).first()
    if not scholarship:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    return scholarship

@router.post("/{scholarship_id}/save")
def toggle_save_scholarship(
    scholarship_id: int,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    user = extract_user_optional(authorization, db)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")

    existing = db.query(SavedScholarship).filter(
        SavedScholarship.user_id == user.id,
        SavedScholarship.scholarship_id == scholarship_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"saved": False, "message": "Scholarship removed from saved list"}
    else:
        new_save = SavedScholarship(user_id=user.id, scholarship_id=scholarship_id)
        db.add(new_save)
        db.commit()
        return {"saved": True, "message": "Scholarship saved successfully"}

@router.post("/{scholarship_id}/apply")
def apply_scholarship(
    scholarship_id: int,
    notes: Optional[str] = None,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    user = extract_user_optional(authorization, db)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")

    existing = db.query(ScholarshipApplication).filter(
        ScholarshipApplication.user_id == user.id,
        ScholarshipApplication.scholarship_id == scholarship_id
    ).first()

    if existing:
        return {"status": existing.status, "message": "Application already submitted"}

    app = ScholarshipApplication(
        user_id=user.id,
        scholarship_id=scholarship_id,
        status="Applied",
        notes=notes or "Applied via ScholarSync AI Platform"
    )
    db.add(app)
    db.commit()
    return {"status": "Applied", "message": "Application submitted successfully"}

@router.get("/user/saved", response_model=List[SavedScholarshipOut])
def get_user_saved_scholarships(authorization: str = Header(None), db: Session = Depends(get_db)):
    user = extract_user_optional(authorization, db)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    return db.query(SavedScholarship).filter(SavedScholarship.user_id == user.id).all()

@router.get("/user/applications", response_model=List[ScholarshipApplicationOut])
def get_user_applications(authorization: str = Header(None), db: Session = Depends(get_db)):
    user = extract_user_optional(authorization, db)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required")
    return db.query(ScholarshipApplication).filter(ScholarshipApplication.user_id == user.id).all()
