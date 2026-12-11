
from rest_framework import serializers

from .models import (
    MemberWorkoutSession,
    WorkoutExerciseLog,
    WorkoutSetLog,
)


class WorkoutSetLogSerializer(serializers.ModelSerializer):
    setNumber = serializers.IntegerField(
        source="set_number",
        read_only=True,
    )

    actualReps = serializers.IntegerField(
        source="actual_reps",
        read_only=True,
    )

    weightKg = serializers.DecimalField(
        source="weight_kg",
        max_digits=7,
        decimal_places=2,
        read_only=True,
        allow_null=True,
    )

    isCompleted = serializers.BooleanField(
        source="is_completed",
        read_only=True,
    )

    class Meta:
        model = WorkoutSetLog

        fields = [
            "id",
            "setNumber",
            "actualReps",
            "weightKg",
            "isCompleted",
            "notes",
            "created_at",
            "updated_at",
        ]

        read_only_fields = fields


class WorkoutExerciseLogSerializer(serializers.ModelSerializer):
    dailyExerciseId = serializers.UUIDField(
        source="daily_exercise_id",
        read_only=True,
    )

    exerciseName = serializers.CharField(
        source="daily_exercise.exercise_name",
        read_only=True,
    )

    prescribedSets = serializers.IntegerField(
        source="daily_exercise.sets",
        read_only=True,
    )

    prescribedReps = serializers.CharField(
        source="daily_exercise.reps",
        read_only=True,
    )

    restSeconds = serializers.IntegerField(
        source="daily_exercise.rest",
        read_only=True,
    )

    day = serializers.CharField(
        source="daily_exercise.day",
        read_only=True,
    )

    instructions = serializers.JSONField(
        source="daily_exercise.instructions",
        read_only=True,
    )

    isCompleted = serializers.BooleanField(
        source="is_completed",
        read_only=True,
    )

    sets = WorkoutSetLogSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = WorkoutExerciseLog

        fields = [
            "id",
            "dailyExerciseId",
            "exerciseName",
            "prescribedSets",
            "prescribedReps",
            "restSeconds",
            "day",
            "instructions",
            "isCompleted",
            "notes",
            "sets",
            "created_at",
            "updated_at",
        ]

        read_only_fields = fields


class MemberWorkoutSessionSerializer(serializers.ModelSerializer):
    assignmentId = serializers.UUIDField(
        source="assignment_id",
        read_only=True,
    )

    memberId = serializers.CharField(
        source="assignment.member_id",
        read_only=True,
    )

    memberName = serializers.SerializerMethodField()

    trainerName = serializers.SerializerMethodField()

    workoutPlanName = serializers.CharField(
        source="assignment.workout_plan.name",
        read_only=True,
    )

    scheduledDate = serializers.DateField(
        source="assignment.scheduled_date",
        read_only=True,
    )

    exerciseLogs = WorkoutExerciseLogSerializer(
        source="exercise_logs",
        many=True,
        read_only=True,
    )

    startedAt = serializers.DateTimeField(
        source="started_at",
        read_only=True,
    )

    completedAt = serializers.DateTimeField(
        source="completed_at",
        read_only=True,
    )

    createdAt = serializers.DateTimeField(
        source="created_at",
        read_only=True,
    )

    updatedAt = serializers.DateTimeField(
        source="updated_at",
        read_only=True,
    )

    class Meta:
        model = MemberWorkoutSession

        fields = [
            "id",
            "assignmentId",
            "memberId",
            "memberName",
            "trainerName",
            "workoutPlanName",
            "scheduledDate",
            "status",
            "startedAt",
            "completedAt",
            "notes",
            "exerciseLogs",
            "createdAt",
            "updatedAt",
        ]

        read_only_fields = fields

    def get_memberName(self, obj):
        return obj.assignment.member.user.get_full_name()

    def get_trainerName(self, obj):
        return obj.assignment.trainer.user.get_full_name()


class WorkoutSetLogUpdateSerializer(serializers.ModelSerializer):
    actualReps = serializers.IntegerField(
        source="actual_reps",
        required=False,
        allow_null=True,
        min_value=0,
    )

    weightKg = serializers.DecimalField(
        source="weight_kg",
        max_digits=7,
        decimal_places=2,
        required=False,
        allow_null=True,
        min_value=0,
    )

    isCompleted = serializers.BooleanField(
        source="is_completed",
        required=False,
    )

    class Meta:
        model = WorkoutSetLog

        fields = [
            "actualReps",
            "weightKg",
            "isCompleted",
            "notes",
        ]

    def validate(self, attrs):
        if self.instance:
            session = self.instance.exercise_log.session

            if session.status == "Completed":
                raise serializers.ValidationError(
                    "This workout session has already been completed."
                )

        actual_reps = attrs.get(
            "actual_reps",
            self.instance.actual_reps if self.instance else None,
        )

        is_completed = attrs.get(
            "is_completed",
            self.instance.is_completed if self.instance else False,
        )

        if is_completed and (
            actual_reps is None or actual_reps < 1
        ):
            raise serializers.ValidationError({
                "actualReps": (
                    "Enter the actual repetitions before "
                    "marking this set as completed."
                )
            })

        return attrs
