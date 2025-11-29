from django.shortcuts import render
from rest_framework import generics
from .serializers import UserSerializers,NotesSerializers
from django.contrib.auth.models import User
from .models import NotesModel
from rest_framework.permissions import AllowAny,IsAuthenticated
# Create your views here.

class UserregisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializers
    permission_classes = [AllowAny]

class NotesView(generics.ListCreateAPIView):
    serializer_class = NotesSerializers
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return NotesModel.objects.filter(owner=user)
    
    def perform_create(self, serializer):
        return serializer.save(owner=self.request.user)

class NotesDeleteView(generics.DestroyAPIView):
    serializer_class = NotesSerializers
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        return NotesModel.objects.filter(owner=user)
