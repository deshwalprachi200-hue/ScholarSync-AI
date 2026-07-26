import os

class Settings:
    PROJECT_NAME: str = "ScholarSync AI Platform"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "scholarsync_super_secret_jwt_key_2026_production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # SQLite default for zero-config setup, PostgreSQL fallback
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./scholarsync.db")

settings = Settings()
