
import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from app.routes.upload import router as upload_router
from app.routes.chat import router as chat_router
from app.routes.reports import router as reports_router
from app.routes.wellness import router as wellness_router

app = FastAPI(
    title="MediQuery API",
    description="Multilingual Medical Report Intelligence Platform",
    version="1.0.0"
)

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router, prefix="/api", tags=["Reports"])
app.include_router(reports_router, prefix="/api", tags=["Report History"])
app.include_router(chat_router, prefix="/api", tags=["Chat"])
app.include_router(wellness_router, prefix="/api", tags=["Wellness"])


@app.get("/")
def home():
    return {"message": "Welcome to MediQuery API!"}


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "MediQuery"
    }
