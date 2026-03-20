from django.urls import path
from .views import create_note, get_notes, search_notes, delete_note, insights

urlpatterns = [
    path('create/', create_note),
    path('list/', get_notes),
    path('search/', search_notes),
    path('delete/<str:id>/', delete_note),
    path('insights/', insights),
]