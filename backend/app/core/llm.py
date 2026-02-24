from langchain_openai import ChatOpenAI
from app.config import settings

def get_llm():
    return ChatOpenAI(
        api_key=settings.openai_api_key, model="gpt-4o-mini", temperature=0.7
    )
