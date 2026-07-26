from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
from app.db.database import Base

def utc_now():
    return datetime.now(timezone.utc)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, default="student")  # 'student' or 'admin'
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=utc_now)

    profile = relationship("StudentProfile", back_populates="user", uselist=False)
    saved_scholarships = relationship("SavedScholarship", back_populates="user")
    applications = relationship("ScholarshipApplication", back_populates="user")
    feedback = relationship("RecommendationFeedback", back_populates="user")

class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    # Personal
    age = Column(Integer, nullable=True)
    gender = Column(String, nullable=True)  # 'Female', 'Male', 'Any'
    state = Column(String, nullable=True)  # Domicile state
    category = Column(String, nullable=True)  # 'General', 'OBC', 'SC', 'ST', 'EWS', 'Minority', 'Women Empowerment'
    nationality = Column(String, default="Indian")

    # Academic
    degree = Column(String, nullable=True)  # 'B.Tech', 'B.Sc', 'M.Tech', 'MBBS', 'Ph.D', 'High School'
    course = Column(String, nullable=True)  # 'Engineering', 'Medical', 'Research', 'Arts', 'Sports'
    branch = Column(String, nullable=True)
    college = Column(String, nullable=True)
    cgpa = Column(Float, default=0.0)
    percentage_12th = Column(Float, default=0.0)
    skills = Column(Text, nullable=True)
    achievements = Column(Text, nullable=True)

    # Financial
    annual_family_income = Column(Float, default=0.0)
    economic_category = Column(String, nullable=True)

    # Preferences
    scholarship_type = Column(String, nullable=True)
    preferred_amount_min = Column(Float, default=0.0)
    preferred_amount_max = Column(Float, default=100000.0)
    provider_preference = Column(String, default="All")  # 'Government', 'Private', 'All'
    preferred_location = Column(String, default="All")

    user = relationship("User", back_populates="profile")

class Scholarship(Base):
    __tablename__ = "scholarships"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    provider = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    amount = Column(Float, nullable=False)
    category = Column(String, default="Engineering", index=True)  # Engineering, Medical, Research, Women Empowerment, Government, Private, International, Sports, Arts
    course = Column(String, nullable=False)
    degree = Column(String, default="B.Tech")
    eligibility_rules = Column(Text, nullable=False)
    income_limit = Column(Float, default=0.0)
    cgpa_requirement = Column(Float, default=0.0)
    gender_requirement = Column(String, default="Any")
    state_requirement = Column(String, default="All")
    deadline = Column(String, nullable=False)
    scholarship_type = Column(String, default="Merit-cum-Need")
    provider_type = Column(String, default="Government")
    application_link = Column(String, default="https://scholarships.gov.in")
    
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=utc_now)

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    scholarship_id = Column(Integer, ForeignKey("scholarships.id"), nullable=False)
    score = Column(Float, nullable=False)
    shap_values = Column(Text, nullable=True)  # JSON serialized SHAP weights
    recommended_at = Column(DateTime, default=utc_now)

class SavedScholarship(Base):
    __tablename__ = "saved_scholarships"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    scholarship_id = Column(Integer, ForeignKey("scholarships.id"), nullable=False)
    saved_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="saved_scholarships")
    scholarship = relationship("Scholarship")

class ScholarshipApplication(Base):
    __tablename__ = "scholarship_applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    scholarship_id = Column(Integer, ForeignKey("scholarships.id"), nullable=False)
    status = Column(String, default="Applied")  # 'Applied', 'Under Review', 'Approved', 'Rejected'
    applied_at = Column(DateTime, default=utc_now)
    notes = Column(Text, nullable=True)

    user = relationship("User", back_populates="applications")
    scholarship = relationship("Scholarship")

class RecommendationFeedback(Base):
    __tablename__ = "recommendation_feedback"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    scholarship_id = Column(Integer, ForeignKey("scholarships.id"), nullable=False)
    clicked = Column(Boolean, default=False)
    saved = Column(Boolean, default=False)
    applied = Column(Boolean, default=False)
    rating = Column(Integer, default=0)  # 1 to 5 star rating
    feedback_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="feedback")
    scholarship = relationship("Scholarship")

class SystemLog(Base):
    __tablename__ = "system_logs"

    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    logged_at = Column(DateTime, default=utc_now)
