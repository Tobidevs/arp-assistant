from fastapi import APIRouter
from ..services.rag_service import RAGService
router = APIRouter()
rag = RAGService()

@router.delete("/delete_files")
def delete_files():
    rag.remove_files()
    return {"message": "Files deleted successfully"}