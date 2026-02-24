from langchain_pinecone import PineconeVectorStore
from pinecone import Pinecone
from .embeddings import get_embeddings
from app.config import settings


def get_vectorstore():
    try:
        pc = Pinecone(api_key=settings.pinecone_api_key, environment="us-west1-gcp")
        index = pc.Index(settings.pinecone_index)
    except Exception as e:
        print(f"Error initializing Pinecone: {e}")
        return None
    return PineconeVectorStore(index=index, embedding=get_embeddings())
