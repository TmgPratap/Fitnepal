
import uuid

from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

from workout_plans.models import (
    DailyWorkoutAssignment,
    DailyWorkoutExercise,
)


class WorkoutSessionStatus(models.TextChoices):
    IN_PROGRESS = "In Progress", "In Progress"
    COMPLETED = "Completed", "Completed"


class MemberWorkoutSession(models.Model):
    """
    Tracks an individual member's actual workout
    against one daily workout assignment.
    """

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    assignment = models.OneToOneField(
        DailyWorkoutAssignment,
        on_delete=models.PROTECT,
        related_name="individual_session",
    )

    status = models.CharField(
        max_length=20,
        choices=WorkoutSessionStatus.choices,
        default=WorkoutSessionStatus.IN_PROGRESS,
    )

    started_at = models.DateTimeField()

    completed_at = models.DateTimeField(
        null=True,
        blank=True,
    )

    notes = models.TextField(
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-started_at"]

    def __str__(self):
        return (
            f"{self.assignment.member} - "
            f"{self.assignment.scheduled_date} - "
            f"{self.status}"
        )


class WorkoutExerciseLog(models.Model):
    """
    Tracks actual performance for one prescribed
    exercise in a daily workout assignment.
    """

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    session = models.ForeignKey(
        MemberWorkoutSession,
        on_delete=models.CASCADE,
        related_name="exercise_logs",
    )

    daily_exercise = models.OneToOneField(
        DailyWorkoutExercise,
        on_delete=models.PROTECT,
        related_name="performance_log",
    )

    is_completed = models.BooleanField(
        default=False,
    )

    notes = models.TextField(
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return (
            f"{self.session} - "
            f"{self.daily_exercise.exercise_name}"
        )


class WorkoutSetLog(models.Model):
    """
    Stores actual performance for an individual set.
    Weight is recorded in kilograms.
    """

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    exercise_log = models.ForeignKey(
        WorkoutExerciseLog,
        on_delete=models.CASCADE,
        related_name="sets",
    )

    set_number = models.PositiveIntegerField(
        validators=[
            MinValueValidator(1),
        ],
    )

    actual_reps = models.PositiveIntegerField(
        null=True,
        blank=True,
    )

    weight_kg = models.DecimalField(
        max_digits=7,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[
            MinValueValidator(0),
        ],
    )

    is_completed = models.BooleanField(
        default=False,
    )

    notes = models.CharField(
        max_length=255,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["set_number"]

        constraints = [
            models.UniqueConstraint(
                fields=[
                    "exercise_log",
                    "set_number",
                ],
                name="unique_workout_exercise_set",
            )
        ]

    def __str__(self):
        return (
            f"{self.exercise_log.daily_exercise.exercise_name} - "
            f"Set {self.set_number}"
        )
