from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from db.mongo import notes_collection
import json
import datetime
from bson import ObjectId

# ✅ CREATE NOTE + DUPLICATE CHECK
@csrf_exempt
def create_note(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body or "{}")

            title = data.get("title")
            if not title:
                return JsonResponse({"error": "Title required"}, status=400)

            # 🔍 Duplicate check (title match)
            existing = notes_collection.find_one({
                "title": {"$regex": f"^{title}$", "$options": "i"}
            })

            if existing:
                return JsonResponse({
                    "warning": "Similar note already exists"
                })

            note = {
                "title": title,
                "description": data.get("description"),
                "tags": data.get("tags", []),
                "priority": data.get("priority"),
                "createdAt": datetime.datetime.now().isoformat(),
                "referenceUrl": data.get("referenceUrl")
            }

            notes_collection.insert_one(note)

            return JsonResponse({"message": "Note added successfully"})

        except Exception as e:
            print(e)
            return JsonResponse({"error": "Server error"}, status=500)


# ✅ VIEW NOTES
def get_notes(request):
    notes = list(notes_collection.find())
    for n in notes:
        n["_id"] = str(n["_id"])
    return JsonResponse(notes, safe=False)


# ✅ SEARCH & FILTER
def search_notes(request):
    keyword = request.GET.get("q", "")
    tag = request.GET.get("tag")
    priority = request.GET.get("priority")

    query = {}

    if keyword:
        query["$or"] = [
            {"title": {"$regex": keyword, "$options": "i"}},
            {"description": {"$regex": keyword, "$options": "i"}},
        ]

    if tag:
        query["tags"] = tag

    if priority:
        query["priority"] = priority

    notes = list(notes_collection.find(query))

    for n in notes:
        n["_id"] = str(n["_id"])

    return JsonResponse(notes, safe=False)


# ✅ DELETE NOTE
@csrf_exempt
def delete_note(request, id):
    notes_collection.delete_one({"_id": ObjectId(id)})
    return JsonResponse({"message": "Deleted successfully"})


# ✅ INSIGHTS PANEL
def insights(request):
    total = notes_collection.count_documents({})

    last7 = datetime.datetime.now() - datetime.timedelta(days=7)
    recent = notes_collection.count_documents({
        "createdAt": {"$gte": last7.isoformat()}
    })

    pipeline = [
        {"$unwind": "$tags"},
        {"$group": {"_id": "$tags", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
        {"$limit": 5}
    ]

    top_tags = list(notes_collection.aggregate(pipeline))

    return JsonResponse({
        "total_notes": total,
        "recent_notes": recent,
        "top_tags": top_tags
    })