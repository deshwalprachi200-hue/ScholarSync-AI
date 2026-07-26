from pydantic import BaseModel
from typing import Optional, List, Dict
from datetime import datetime

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: int
    email: str
    full_name: str
    role: str

class UserRegister(BaseModel):
    email: str
    password: str
    full_name: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    is_active: bool

    class Config:
        from_attributes = True

# Profile Schemas
class StudentProfileBase(BaseModel):
    age: Optional[int] = None
    gender: Optional[str] = None
    state: Optional[str] = None
    category: Optional[str] = None
    nationality: Optional[str] = "Indian"
    degree: Optional[str] = None
    course: Optional[str] = None
    branch: Optional[str] = None
    college: Optional[str] = None
    cgpa: Optional[float] = 0.0
    percentage_12th: Optional[float] = 0.0
    skills: Optional[str] = ""
    achievements: Optional[str] = ""
    annual_family_income: Optional[float] = 0.0
    economic_category: Optional[str] = None
    scholarship_type: Optional[str] = None
    preferred_amount_min: Optional[float] = 0.0
    preferred_amount_max: Optional[float] = 100000.0
    provider_preference: Optional[str] = "All"
    preferred_location: Optional[str] = "All"

class StudentProfileCreate(StudentProfileBase):
    pass

class StudentProfileOut(StudentProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# Scholarship Schemas
class ScholarshipBase(BaseModel):
    name: str
    provider: str
    description: str
    amount: float
    category: Optional[str] = "Engineering"
    course: str
    degree: Optional[str] = "B.Tech"
    eligibility_rules: str
    income_limit: Optional[float] = 0.0
    cgpa_requirement: Optional[float] = 0.0
    gender_requirement: Optional[str] = "Any"
    state_requirement: Optional[str] = "All"
    deadline: str
    scholarship_type: Optional[str] = "Merit-cum-Need"
    provider_type: Optional[str] = "Government"
    application_link: Optional[str] = "https://scholarships.gov.in"

class ScholarshipCreate(ScholarshipBase):
    pass

class ScholarshipOut(ScholarshipBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# SHAP & Recommendation Output Schemas
class FeatureImportance(BaseModel):
    feature_name: str
    impact_score: float
    direction: str  # 'positive' or 'negative'

class RecommendationOut(BaseModel):
    scholarship: ScholarshipOut
    score: float
    match_percentage: int
    reasons: List[str]
    breakdown: Dict[str, float]
    shap_features: List[FeatureImportance]
    is_eligible: bool
    ineligible_reasons: List[str]

# Feedback Schema
class FeedbackCreate(BaseModel):
    scholarship_id: int
    clicked: Optional[bool] = False
    saved: Optional[bool] = False
    applied: Optional[bool] = False
    rating: Optional[int] = 0

# Chatbot Schema
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    answer: str
    matched_scholarships: List[ScholarshipOut]

# Saved & Application Schemas
class SavedScholarshipOut(BaseModel):
    id: int
    scholarship: ScholarshipOut
    saved_at: datetime

    class Config:
        from_attributes = True

class ScholarshipApplicationOut(BaseModel):
    id: int
    scholarship: ScholarshipOut
    status: str
    applied_at: datetime

    class Config:
        from_attributes = True
