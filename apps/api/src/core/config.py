from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    BETTER_AUTH_SECRET: str
    BETTER_AUTH_URL: str
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Multi-User Todo API"

    class Config:
        env_file = ".env"

settings = Settings()
