import uuid

from django.db import models

from exercises.models import Exercise


class WorkoutPlanStatus(models.TextChoices):
    ACTIVE = "Active", "Active"
    INACTIVE = "Inactive", "Inactive"


class WorkoutGoal(models.TextChoices):
    WEIGHT_LOSS = "Weight Loss", "Weight Loss"
    MUSCLE_BUILDING = "Muscle Building", "Muscle Building"
    STRENGTH = "Strength", "Strength"
    GENERAL_FITNESS = "General Fitness", "General Fitness"
    FLEXIBILITY = "Flexibility", "Flexibility"


class WorkoutDifficulty(models.TextChoices):
    BEGINNER = "Beginner", "Beginner"
    INTERMEDIATE = "Intermediate", "Intermediate"
    ADVANCED = "Advanced", "Advanced"


class WorkoutPlan(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    name = models.CharField(
        max_length=150,
    )

    description = models.TextField(
        blank=True,
    )

    goal = models.CharField(
        max_length=30,
        choices=WorkoutGoal.choices,
    )

    difficulty = models.CharField(
        max_length=20,
        choices=WorkoutDifficulty.choices,
    )

    duration_weeks = models.PositiveIntegerField(
        default=1,
    )

    days_per_week = models.PositiveIntegerField(
        default=3,
    )

    assigned_trainer = models.ForeignKey(
        "trainers.Trainer",
        on_delete=models.PROTECT,
        related_name="workout_plans",
    )

    status = models.CharField(
        max_length=10,
        choices=WorkoutPlanStatus.choices,
        default=WorkoutPlanStatus.ACTIVE,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name


class WorkoutPlanExercise(models.Model):
    workout_plan = models.ForeignKey(
        WorkoutPlan,
        on_delete=models.CASCADE,
        related_name="exercises",
    )

    exercise = models.ForeignKey(
        Exercise,
        on_delete=models.PROTECT,
        related_name="workout_plan_exercises",
    )

    sets = models.PositiveIntegerField(
        default=3,
    )

    reps = models.CharField(
        max_length=50,
    )

    rest = models.PositiveIntegerField(
        default=60,
        help_text="Rest time between sets in seconds.",
    )

    day = models.CharField(
        max_length=50,
        help_text="Training day, for example Day 1 or Monday.",
    )

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return f"{self.workout_plan.name} - {self.exercise.name}"

class DailyWorkoutAssignmentStatus(models.TextChoices):
    ASSIGNED = "Assigned", "Assigned"
    IN_PROGRESS = "In Progress", "In Progress"
    COMPLETED = "Completed", "Completed"
    MISSED = "Missed", "Missed"


class DailyWorkoutAssignment(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    member = models.ForeignKey(
        "members.Member",
        on_delete=models.PROTECT,
        related_name="daily_workout_assignments",
    )

    trainer = models.ForeignKey(
        "trainers.Trainer",
        on_delete=models.PROTECT,
        related_name="daily_workout_assignments",
    )

    workout_plan = models.ForeignKey(
        WorkoutPlan,
        on_delete=models.PROTECT,
        related_name="daily_assignments",
    )

    scheduled_date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=DailyWorkoutAssignmentStatus.choices,
        default=DailyWorkoutAssignmentStatus.ASSIGNED,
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
        ordering = ["scheduled_date"]

        constraints = [
            models.UniqueConstraint(
                fields=[
                    "member",
                    "scheduled_date",
                ],
                name="unique_member_daily_workout",
            )
        ]

    def __str__(self):
        return (
            f"{self.member} - "
            f"{self.scheduled_date} - "
            f"{self.workout_plan.name}"
        )


class DailyWorkoutExercise(models.Model):
    assignment = models.ForeignKey(
        DailyWorkoutAssignment,
        on_delete=models.CASCADE,
        related_name="exercises",
    )

    exercise = models.ForeignKey(
        Exercise,
        on_delete=models.PROTECT,
        related_name="daily_workout_exercises",
    )

    exercise_name = models.CharField(
        max_length=150,
    )

    sets = models.PositiveIntegerField()

    reps = models.CharField(
        max_length=50,
    )

    rest = models.PositiveIntegerField(
        help_text="Rest time between sets in seconds.",
    )

    day = models.CharField(
        max_length=50,
    )

    instructions = models.JSONField(
        default=list,
        blank=True,
    )

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return (
            f"{self.assignment} - "
            f"{self.exercise_name}"
        )