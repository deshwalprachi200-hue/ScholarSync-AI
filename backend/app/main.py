from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.database import engine, Base
from app.api.endpoints import auth, profile, scholarships, recommendations, feedback, chatbot, analytics, admin

# Initialize DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Production AI-Powered EdTech SaaS Platform API - ScholarSync AI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["Authentication"])
app.include_router(profile.router, prefix=f"{settings.API_V1_STR}/profile", tags=["Student Profile"])
app.include_router(scholarships.router, prefix=f"{settings.API_V1_STR}/scholarships", tags=["Scholarships"])
app.include_router(recommendations.router, prefix=f"{settings.API_V1_STR}/recommendations", tags=["AI Recommendations"])
app.include_router(feedback.router, prefix=f"{settings.API_V1_STR}/feedback", tags=["Feedback Learning Loop"])
app.include_router(chatbot.router, prefix=f"{settings.API_V1_STR}/chat", tags=["RAG Chatbot Assistant"])
app.include_router(analytics.router, prefix=f"{settings.API_V1_STR}/analytics", tags=["Analytics Dashboard"])
app.include_router(admin.router, prefix=f"{settings.API_V1_STR}/admin", tags=["Admin Operations"])

@app.get("/")
def root():
    return {
        "message": "Welcome to ScholarSync AI Platform API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": settings.PROJECT_NAME}
