import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict, Tuple, Any

class HybridRecommendationEngine:
    def __init__(self):
        self.tfidf = TfidfVectorizer(stop_words='english')

    def check_hard_eligibility(self, profile: Any, scholarship: Any) -> Tuple[bool, List[str]]:
        ineligible_reasons = []

        # 1. Income Filter
        if scholarship.income_limit and scholarship.income_limit > 0:
            if profile.annual_family_income and profile.annual_family_income > scholarship.income_limit:
                ineligible_reasons.append(
                    f"Annual income (${profile.annual_family_income:,.0f}) exceeds maximum limit (${scholarship.income_limit:,.0f})"
                )

        # 2. CGPA Filter
        if scholarship.cgpa_requirement and scholarship.cgpa_requirement > 0:
            if (profile.cgpa or 0.0) < scholarship.cgpa_requirement:
                ineligible_reasons.append(
                    f"CGPA ({profile.cgpa or 0.0:.1f}) is below minimum requirement ({scholarship.cgpa_requirement:.1f})"
                )

        # 3. Gender Filter
        if scholarship.gender_requirement and scholarship.gender_requirement.strip().lower() not in ["any", "all", "other"]:
            if profile.gender and profile.gender.strip().lower() != scholarship.gender_requirement.strip().lower():
                ineligible_reasons.append(
                    f"Scholarship is restricted to {scholarship.gender_requirement} candidates"
                )

        # 4. Category Reservation Filter
        if scholarship.category and scholarship.category.strip().lower() not in ["all", "general", "any"]:
            if profile.category and scholarship.category.strip().lower() not in profile.category.strip().lower() and profile.category.strip().lower() not in scholarship.category.strip().lower():
                # Allow cross matching if category is engineering/medical vs reserved category
                if scholarship.category.lower() in ["women empowerment", "diversity"] and profile.gender.lower() != "female":
                    ineligible_reasons.append(f"Restricted to {scholarship.category} candidates")

        # 5. State / Domicile Location Filter
        if scholarship.state_requirement and scholarship.state_requirement.strip().lower() not in ["all", "national", "any"]:
            if profile.state and profile.state.strip().lower() != scholarship.state_requirement.strip().lower():
                ineligible_reasons.append(
                    f"Geographic restriction: restricted to students from {scholarship.state_requirement}"
                )

        # 6. Course & Degree Compatibility
        if scholarship.course and scholarship.course.strip().lower() not in ["all", "any general", "any"]:
            prof_course_str = f"{profile.degree or ''} {profile.course or ''} {profile.branch or ''}".lower()
            sch_course_str = scholarship.course.lower()
            keywords = [k.strip() for k in sch_course_str.replace("/", ",").split(",") if k.strip()]
            matched = any(k in prof_course_str for k in keywords)
            if not matched and sch_course_str not in prof_course_str:
                ineligible_reasons.append(
                    f"Course mismatch: required target fields '{scholarship.course}'"
                )

        is_eligible = len(ineligible_reasons) == 0
        return is_eligible, ineligible_reasons

    def calculate_hybrid_score(self, profile: Any, scholarship: Any, is_eligible: bool, user_feedback_history: List[Any] = None) -> Tuple[float, Dict[str, float]]:
        """
        Calculates 5-factor score:
        - 30% Academic Match
        - 25% Eligibility Strictness & Margin Match
        - 20% Financial Need Match
        - 15% Course Match & TF-IDF Vector Similarity
        - 10% Preference Match
        + Interaction Feedback Boost
        """
        user_cgpa = profile.cgpa or 0.0
        req_cgpa = scholarship.cgpa_requirement or 5.0
        
        # 1. Academic Score (30%)
        cgpa_score = min(1.0, user_cgpa / 10.0)
        if req_cgpa > 0:
            if user_cgpa >= req_cgpa:
                cgpa_score = min(1.0, 0.7 + 0.3 * ((user_cgpa - req_cgpa) / max(0.1, 10.0 - req_cgpa)))
            else:
                cgpa_score = max(0.0, user_cgpa / req_cgpa * 0.5)

        perc_12th = (profile.percentage_12th or 0.0) / 100.0
        academic_score = (cgpa_score * 0.7 + perc_12th * 0.3)

        # 2. Eligibility Strictness Score (25%)
        if not is_eligible:
            eligibility_score = 0.25
        else:
            income_margin = 1.0
            if scholarship.income_limit > 0 and profile.annual_family_income > 0:
                income_ratio = profile.annual_family_income / scholarship.income_limit
                income_margin = max(0.5, 1.0 - (income_ratio * 0.3))
            
            cgpa_margin = 1.0
            if scholarship.cgpa_requirement > 0 and user_cgpa >= scholarship.cgpa_requirement:
                cgpa_margin = min(1.0, 0.8 + 0.2 * (user_cgpa - scholarship.cgpa_requirement))

            eligibility_score = min(1.0, 0.85 + 0.15 * (income_margin * cgpa_margin))

        # 3. Financial Need Score (20%)
        student_income = profile.annual_family_income or 50000.0
        if scholarship.income_limit > 0:
            need_score = max(0.0, 1.0 - (student_income / (scholarship.income_limit * 1.2)))
            financial_score = min(1.0, need_score + 0.2)
        else:
            if student_income < 10000:
                financial_score = 0.9
            elif student_income < 25000:
                financial_score = 0.75
            else:
                financial_score = 0.65

        # 4. Course Match & Text Similarity (15%)
        prof_words = set(f"{profile.degree or ''} {profile.course or ''} {profile.branch or ''} {profile.skills or ''}".lower().split())
        sch_words = set(f"{scholarship.name} {scholarship.course} {scholarship.description} {scholarship.eligibility_rules}".lower().split())
        
        if prof_words and sch_words:
            intersection = prof_words.intersection(sch_words)
            sim = len(intersection) / max(1, len(prof_words))
            course_score = min(1.0, max(0.20, float(sim) * 1.8))
        else:
            course_score = 0.50

        # 5. Preference Match (10%)
        pref_score = 0.5
        if profile.scholarship_type and profile.scholarship_type.lower() in scholarship.scholarship_type.lower():
            pref_score += 0.3
        if profile.provider_preference and profile.provider_preference.lower() != "all":
            if profile.provider_preference.lower() in scholarship.provider_type.lower():
                pref_score += 0.2
        if profile.preferred_amount_min and profile.preferred_amount_max:
            if profile.preferred_amount_min <= scholarship.amount <= profile.preferred_amount_max:
                pref_score += 0.2

        preference_score = min(1.0, pref_score)

        # Base weighted score calculation (30% + 25% + 20% + 15% + 10%)
        raw_score = (
            0.30 * academic_score +
            0.25 * eligibility_score +
            0.20 * financial_score +
            0.15 * course_score +
            0.10 * preference_score
        )

        # Feedback Learning Loop adjustment:
        # Check if student clicked, saved, or applied to similar grants
        if user_feedback_history:
            for fb in user_feedback_history:
                if fb.scholarship_id == scholarship.id:
                    if fb.applied:
                        raw_score += 0.08
                    elif fb.saved:
                        raw_score += 0.05
                    elif fb.clicked:
                        raw_score += 0.02
                    if fb.rating and fb.rating > 3:
                        raw_score += (fb.rating - 3) * 0.02

        if not is_eligible:
            raw_score = raw_score * 0.45

        final_score = min(99.0, max(15.0, raw_score * 100.0))

        breakdown = {
            "academic": round(academic_score * 100, 1),
            "eligibility": round(eligibility_score * 100, 1),
            "financial": round(financial_score * 100, 1),
            "course": round(course_score * 100, 1),
            "preference": round(preference_score * 100, 1)
        }

        return round(final_score, 1), breakdown

recommendation_engine = HybridRecommendationEngine()
