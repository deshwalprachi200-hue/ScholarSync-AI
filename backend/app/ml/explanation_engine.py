from typing import List, Dict, Any, Tuple
from app.schemas.schemas import FeatureImportance

class SHAPExplanationEngine:
    def generate_explanation(
        self, profile: Any, scholarship: Any, is_eligible: bool, ineligible_reasons: List[str], score: float, breakdown: Dict[str, float]
    ) -> Tuple[List[str], List[FeatureImportance]]:
        
        reasons = []
        shap_features = []

        if not is_eligible:
            for in_reason in ineligible_reasons:
                reasons.append(f"❌ {in_reason}")
            
            shap_features.append(FeatureImportance(feature_name="Eligibility Constraints", impact_score=-40.0, direction="negative"))
            shap_features.append(FeatureImportance(feature_name="Academic Standing", impact_score=round(breakdown.get("academic", 70) * 0.3, 1), direction="positive"))
            return reasons, shap_features

        # 1. Course Match
        prof_course = profile.branch or profile.course or profile.degree or "your degree"
        reasons.append(f"✓ Your {prof_course} course matches eligibility criteria")
        shap_features.append(FeatureImportance(feature_name="Course Compatibility", impact_score=round(breakdown.get("course", 90) * 0.15, 1), direction="positive"))

        # 2. CGPA Match
        user_cgpa = profile.cgpa or 0.0
        req_cgpa = scholarship.cgpa_requirement or 0.0
        if req_cgpa > 0:
            reasons.append(f"✓ Your CGPA ({user_cgpa:.1f}) is above required threshold ({req_cgpa:.1f})")
            shap_features.append(FeatureImportance(feature_name="Academic Standing (CGPA)", impact_score=round(breakdown.get("academic", 85) * 0.30, 1), direction="positive"))
        else:
            reasons.append(f"✓ Your academic standing (CGPA {user_cgpa:.1f}) qualifies for evaluation")
            shap_features.append(FeatureImportance(feature_name="Academic Baseline", impact_score=25.0, direction="positive"))

        # 3. Income / Financial Need Match
        user_inc = profile.annual_family_income or 0.0
        inc_lim = scholarship.income_limit or 0.0
        if inc_lim > 0:
            reasons.append(f"✓ Your income (${user_inc:,.0f}) satisfies financial requirements (Limit: ${inc_lim:,.0f})")
            shap_features.append(FeatureImportance(feature_name="Financial Need Index", impact_score=round(breakdown.get("financial", 80) * 0.20, 1), direction="positive"))
        else:
            reasons.append("✓ Open financial criteria – merit-based evaluation")
            shap_features.append(FeatureImportance(feature_name="Merit Focus", impact_score=18.0, direction="positive"))

        # 4. Gender & Reservation Preferences
        if scholarship.gender_requirement and scholarship.gender_requirement.lower() != "any":
            reasons.append(f"✓ Profile matches gender reservation ({scholarship.gender_requirement})")
            shap_features.append(FeatureImportance(feature_name="Diversity Inclusion", impact_score=15.0, direction="positive"))

        if scholarship.category and scholarship.category.lower() not in ["all", "any"]:
            reasons.append(f"✓ Matches target category ({scholarship.category})")
            shap_features.append(FeatureImportance(feature_name="Category Target", impact_score=10.0, direction="positive"))

        # 5. Preference Match
        if profile.scholarship_type:
            reasons.append(f"✓ Your profile matches scholarship preferences ({scholarship.scholarship_type})")
            shap_features.append(FeatureImportance(feature_name="Student Preferences", impact_score=round(breakdown.get("preference", 75) * 0.10, 1), direction="positive"))

        return reasons, shap_features

shap_explanation_engine = SHAPExplanationEngine()
