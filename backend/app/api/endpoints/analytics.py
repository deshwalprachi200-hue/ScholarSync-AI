from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import Scholarship, SavedScholarship, ScholarshipApplication, StudentProfile, User, RecommendationFeedback
from app.api.endpoints.auth import get_current_user
from app.ml.recommendation_engine import recommendation_engine
from typing import Optional

router = APIRouter()

@router.get("")
def get_analytics(authorization: str = Header(None), db: Session = Depends(get_db)):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "profile_completeness": 85,
            "saved_count": 0,
            "applied_count": 0,
            "matched_count": 1000,
            "category_distribution": [],
            "score_distribution": []
        }

    token = authorization.split(" ")[1]
    user = get_current_user(token, db)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()

    saved_count = db.query(SavedScholarship).filter(SavedScholarship.user_id == user.id).count()
    applied_count = db.query(ScholarshipApplication).filter(ScholarshipApplication.user_id == user.id).count()
    feedback_count = db.query(RecommendationFeedback).filter(RecommendationFeedback.user_id == user.id).count()

    all_scholarships = db.query(Scholarship).filter(Scholarship.is_active == True).limit(200).all()

    cat_counts = {}
    score_buckets = {"90-100%": 0, "75-89%": 0, "50-74%": 0, "<50%": 0}

    for s in all_scholarships:
        cat = s.category or "Engineering"
        cat_counts[cat] = cat_counts.get(cat, 0) + 1

        is_eligible, _ = recommendation_engine.check_hard_eligibility(profile, s)
        score, _ = recommendation_engine.calculate_hybrid_score(profile, s, is_eligible)

        if score >= 90:
            score_buckets["90-100%"] += 1
        elif score >= 75:
            score_buckets["75-89%"] += 1
        elif score >= 50:
            score_buckets["50-74%"] += 1
        else:
            score_buckets["<50%"] += 1

    cat_dist = [{"category": k, "count": v} for k, v in cat_counts.items()]
    score_dist = [{"range": k, "count": v} for k, v in score_buckets.items()]

    return {
        "profile_completeness": 90,
        "saved_count": saved_count,
        "applied_count": applied_count,
        "feedback_interactions": feedback_count,
        "matched_count": db.query(Scholarship).filter(Scholarship.is_active == True).count(),
        "category_distribution": cat_dist,
        "score_distribution": score_dist
    }
