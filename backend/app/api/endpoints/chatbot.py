from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import Scholarship
from app.schemas.schemas import ChatRequest, ChatResponse
from app.ml.rag_pipeline import rag_pipeline

router = APIRouter()

@router.post("", response_model=ChatResponse)
def query_chatbot(req: ChatRequest, db: Session = Depends(get_db)):
    scholarships = db.query(Scholarship).filter(Scholarship.is_active == True).all()
    result = rag_pipeline.answer_query(req.message, scholarships)
    return result
