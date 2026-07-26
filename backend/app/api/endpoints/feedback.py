from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import RecommendationFeedback, User
from app.schemas.schemas import FeedbackCreate
from app.api.endpoints.auth import get_current_user

router = APIRouter()

@router.post("")
def record_feedback(
    fb_in: FeedbackCreate,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    token = authorization.split(" ")[1]
    user = get_current_user(token, db)

    existing = db.query(RecommendationFeedback).filter(
        RecommendationFeedback.user_id == user.id,
        RecommendationFeedback.scholarship_id == fb_in.scholarship_id
    ).first()

    if existing:
        if fb_in.clicked is not None: existing.clicked = fb_in.clicked
        if fb_in.saved is not None: existing.saved = fb_in.saved
        if fb_in.applied is not None: existing.applied = fb_in.applied
        if fb_in.rating is not None and fb_in.rating > 0: existing.rating = fb_in.rating
        db.commit()
        return {"status": "updated", "message": "Feedback updated"}
    else:
        new_fb = RecommendationFeedback(
            user_id=user.id,
            scholarship_id=fb_in.scholarship_id,
            clicked=fb_in.clicked or False,
            saved=fb_in.saved or False,
            applied=fb_in.applied or False,
            rating=fb_in.rating or 0
        )
        db.add(new_fb)
        db.commit()
        return {"status": "created", "message": "Feedback recorded for ML training"}
