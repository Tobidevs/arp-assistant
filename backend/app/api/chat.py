from fastapi import APIRouter
from ..schemas.chat import ChatRequest
from ..services.rag_service import RAGService

router = APIRouter()
rag = RAGService()

@router.post("/chat")
async def chat(chat: ChatRequest):
    response = rag.run(chat.message)
    return {"response": response}