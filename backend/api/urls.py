from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from django.urls import path
from .views import UserregisterView,NotesDeleteView,NotesView

urlpatterns = [
    
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('register/',UserregisterView.as_view(),name="user-register"),
    path('notes/',NotesView.as_view(),name="notes-list-create"),
    path('notesdelete/<int:pk>/',NotesDeleteView.as_view(),name="delete-note"),
]