
import uuid

from django.db import models


class ExerciseCategory(models.TextChoices):
    STRENGTH = "Strength", "Strength"
    CARDIO = "Cardio", "Cardio"
    FLEXIBILITY = "Flexibility", "Flexibility"
    BALANCE = "Balance", "Balance"
    FUNCTIONAL = "Functional", "Functional"


class MuscleGroup(models.TextChoices):
    CHEST = "Chest", "Chest"
    BACK = "Back", "Back"
    SHOULDERS = "Shoulders", "Shoulders"
    ARMS = "Arms", "Arms"
    LEGS = "Legs", "Legs"
    CORE = "Core", "Core"
    FULL_BODY = "Full Body", "Full Body"


class ExerciseDifficulty(models.TextChoices):
    BEGINNER = "Beginner", "Beginner"
    INTERMEDIATE = "Intermediate", "Intermediate"
    ADVANCED = "Advanced", "Advanced"


class ExerciseStatus(models.TextChoices):
    ACTIVE = "Active", "Active"
    INACTIVE = "Inactive", "Inactive"


class Exercise(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    name = models.CharField(max_length=150, unique=True)

    category = models.CharField(
        max_length=30,
        choices=ExerciseCategory.choices,
    )

    muscle_group = models.CharField(
        max_length=30,
        choices=MuscleGroup.choices,
    )

    difficulty = models.CharField(
        max_length=20,
        choices=ExerciseDifficulty.choices,
    )

    equipment = models.JSONField(default=list, blank=True)
    instructions = models.JSONField(default=list, blank=True)

    description = models.TextField(blank=True)

    duration = models.PositiveIntegerField(
        help_text="Estimated duration in minutes."
    )

    calories_burned = models.PositiveIntegerField(
        default=0,
        help_text="Estimated calories burned."
    )

    status = models.CharField(
        max_length=10,
        choices=ExerciseStatus.choices,
        default=ExerciseStatus.ACTIVE,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name
