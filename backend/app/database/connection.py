
import os
from pathlib import Path
from dotenv import load_dotenv
from pymongo import MongoClient

# Locate backend/.env explicitly
BASE_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BASE_DIR / ".env"

load_dotenv(ENV_FILE)

MONGODB_URI = os.getenv("MONGODB_URI")

if not MONGODB_URI:
    raise RuntimeError("MONGODB_URI is missing from backend/.env.")

client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=5000
)

db = client["mediquery"]


def check_connection():
    """Check whether MongoDB is reachable."""
    try:
        client.admin.command("ping")
        print("MongoDB connected successfully!")
        print("Database: mediquery")
        return True

    except Exception as error:
        print("MongoDB connection failed!")
        print("Error:", error)
        return False
