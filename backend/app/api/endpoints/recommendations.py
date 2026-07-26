from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models.models import Scholarship, StudentProfile, Recommendation, RecommendationFeedback, User
from app.schemas.schemas import RecommendationOut
from app.ml.recommendation_engine import recommendation_engine
from app.ml.explanation_engine import shap_explanation_engine
from app.api.endpoints.auth import get_current_user

router = APIRouter()

@router.post("", response_model=List[RecommendationOut])
def generate_recommendations(
    authorization: str = Header(None),
    limit: int = 50,
    db: Session = Depends(get_db)
):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    token = authorization.split(" ")[1]
    user = get_current_user(token, db)

    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)
        db.commit()

    user_feedback = db.query(RecommendationFeedback).filter(RecommendationFeedback.user_id == user.id).all()
    all_scholarships = db.query(Scholarship).filter(Scholarship.is_active == True).all()

    recommendations = []
    for s in all_scholarships:
        # 1. Hard Filter
        is_eligible, ineligible_reasons = recommendation_engine.check_hard_eligibility(profile, s)
        
        # 2. Hybrid Scoring & Feedback Loop Adjustment
        score, breakdown = recommendation_engine.calculate_hybrid_score(profile, s, is_eligible, user_feedback)

        # 3. SHAP Explainability Generation
        reasons, shap_features = shap_explanation_engine.generate_explanation(
            profile, s, is_eligible, ineligible_reasons, score, breakdown
        )

        recommendations.append({
            "scholarship": s,
            "score": score,
            "match_percentage": int(round(score)),
            "reasons": reasons,
            "breakdown": breakdown,
            "shap_features": shap_features,
            "is_eligible": is_eligible,
            "ineligible_reasons": ineligible_reasons
        })

    # Rank descending by score, eligible items first
    recommendations.sort(key=lambda x: (x["is_eligible"], x["score"]), reverse=True)

    # Log top recommendation
    if recommendations:
        top = recommendations[0]
        rec_log = Recommendation(
            user_id=user.id,
            scholarship_id=top["scholarship"].id,
            score=top["score"],
            shap_values="; ".join([f"{f.feature_name}:{f.impact_score}" for f in top["shap_features"]])
        )
        db.add(rec_log)
        db.commit()

    return recommendations[:limit]
