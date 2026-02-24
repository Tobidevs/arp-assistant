from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    pinecone_api_key: str
    openai_api_key: str
    pinecone_index: str

    class Config:
        env_file = ".env" 

@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()