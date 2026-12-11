
from django.contrib import admin

from .models import Exercise


@admin.register(Exercise)
class ExerciseAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "muscle_group",
        "difficulty",
        "status",
        "duration",
    )

    list_filter = (
        "category",
        "muscle_group",
        "difficulty",
        "status",
    )

    search_fields = ("name", "description")
