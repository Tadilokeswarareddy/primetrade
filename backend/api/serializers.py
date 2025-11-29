from django.contrib.auth.models import User
from rest_framework import serializers
from .models import NotesModel

class UserSerializers(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,min_length=8)
    class Meta:
        model = User
        fields = ['username','password','email']
    
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
    
class NotesSerializers(serializers.ModelSerializer):
    owner = serializers.ReadOnlyField(source='owner.username')
    class Meta:
        model = NotesModel
        fields = "__all__"

    



