import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("DB_NAME", "budget_mart_db")

try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    print(f"Successfully connected to MongoDB Atlas: {DB_NAME}")
except Exception as e:
    print(f"MongoDB Connection Error: {e}")
    db = None