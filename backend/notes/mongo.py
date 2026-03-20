from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["resource_notes_db"]
notes_collection = db["notes"]
