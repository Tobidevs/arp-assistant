from fastapi import APIRouter, UploadFile, File
import shutil
import os
from ..services.rag_service import RAGService

router = APIRouter()
rag = RAGService()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = f"temp_{file.filename}"
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        return {"error": f"Failed to save file: {e}"}
        
    rag.ingest_pdf(file_path)
    os.remove(file_path)
    return {"message": "File uploaded and ingested successfully"}