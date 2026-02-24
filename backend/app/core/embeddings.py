from langchain_openai import OpenAIEmbeddings
from app.config import settings


def get_embeddings():
    return OpenAIEmbeddings(
        api_key=settings.openai_api_key, model="text-embedding-3-small", dimensions=1536
    )
