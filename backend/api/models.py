from django.db import models
from django.contrib.auth.models import User 
# Create your models here.

class NotesModel(models.Model):
    owner = models.ForeignKey(User,related_name="notes",on_delete=models.CASCADE)
    title = models.CharField(max_length=50)
    note = models.TextField()

    def __str__(self):
        return self.title
