from pymongo import MongoClient

# MongoDB connect
client = MongoClient("mongodb://localhost:27017")

# Database create/use
db = client["notesDB"]

# Collection create/use
notes_collection = db["notes"]