
from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from accounts.models import User
from exercises.models import Exercise
from members.models import Member
from trainers.models import Trainer
from trainer_bookings.models import TrainerBooking

from .models import (
    WorkoutPlan,
    WorkoutPlanExercise,
    DailyWorkoutAssignment,
    DailyWorkoutExercise,
)


class WorkoutPlanExerciseSerializer(serializers.ModelSerializer):
    exerciseName = serializers.CharField(
        source="exercise.name",
        read_only=True,
    )

    exerciseId = serializers.PrimaryKeyRelatedField(
        source="exercise",
        queryset=Exercise.objects.filter(status="Active"),
    )

    class Meta:
        model = WorkoutPlanExercise
        fields = [
            "id",
            "exerciseId",
            "exerciseName",
            "sets",
            "reps",
            "rest",
            "day",
        ]
        read_only_fields = [
            "id",
            "exerciseName",
        ]

    def validate_sets(self, value):
        if value < 1:
            raise serializers.ValidationError(
                "Sets must be at least 1."
            )
        return value

    def validate_rest(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Rest cannot be negative."
            )
        return value


class WorkoutPlanSerializer(serializers.ModelSerializer):
    exercises = WorkoutPlanExerciseSerializer(
        many=True,
    )

    durationWeeks = serializers.IntegerField(
        source="duration_weeks",
    )

    daysPerWeek = serializers.IntegerField(
        source="days_per_week",
    )

    assignedTrainer = serializers.PrimaryKeyRelatedField(
        source="assigned_trainer",
        queryset=Trainer.objects.select_related("user").all(),
    )

    assignedTrainerName = serializers.SerializerMethodField(
        read_only=True,
    )

    createdAt = serializers.DateTimeField(
        source="created_at",
        read_only=True,
    )

    class Meta:
        model = WorkoutPlan
        fields = [
            "id",
            "name",
            "description",
            "goal",
            "difficulty",
            "durationWeeks",
            "daysPerWeek",
            "assignedTrainer",
            "assignedTrainerName",
            "exercises",
            "status",
            "createdAt",
        ]
        read_only_fields = [
            "id",
            "createdAt",
            "assignedTrainerName",
        ]

    def get_assignedTrainerName(self, obj):
        user = obj.assigned_trainer.user
        full_name = user.get_full_name().strip()

        return full_name or user.email

    def create(self, validated_data):
        exercises_data = validated_data.pop(
            "exercises",
            [],
        )

        with transaction.atomic():
            workout_plan = WorkoutPlan.objects.create(
                **validated_data
            )

            for exercise_data in exercises_data:
                WorkoutPlanExercise.objects.create(
                    workout_plan=workout_plan,
                    **exercise_data,
                )

        return workout_plan

    def update(self, instance, validated_data):
        exercises_data = validated_data.pop(
            "exercises",
            None,
        )

        with transaction.atomic():
            for attribute, value in validated_data.items():
                setattr(instance, attribute, value)

            instance.save()

            if exercises_data is not None:
                instance.exercises.all().delete()

                for exercise_data in exercises_data:
                    WorkoutPlanExercise.objects.create(
                        workout_plan=instance,
                        **exercise_data,
                    )

        return instance


# --------------------------------------------------
# Daily Workout Assignment Exercise Serializer
# --------------------------------------------------

class DailyWorkoutExerciseSerializer(serializers.ModelSerializer):
    exerciseName = serializers.CharField(
        source="exercise_name",
        read_only=True,
    )

    class Meta:
        model = DailyWorkoutExercise
        fields = [
            "id",
            "exerciseName",
            "sets",
            "reps",
            "rest",
            "day",
            "instructions",
        ]
        read_only_fields = fields


# --------------------------------------------------
# Daily Workout Assignment Serializer
# --------------------------------------------------


class DailyWorkoutAssignmentSerializer(serializers.ModelSerializer):
    memberId = serializers.PrimaryKeyRelatedField(
        source="member",
        queryset=Member.objects.select_related("user").all(),
    )

    memberName = serializers.SerializerMethodField(
        read_only=True,
    )

    trainerId = serializers.PrimaryKeyRelatedField(
        source="trainer",
        queryset=Trainer.objects.select_related("user").all(),
    )

    trainerName = serializers.SerializerMethodField(
        read_only=True,
    )

    workoutPlanId = serializers.PrimaryKeyRelatedField(
        source="workout_plan",
        queryset=WorkoutPlan.objects.all(),
    )

    workoutPlanName = serializers.CharField(
        source="workout_plan.name",
        read_only=True,
    )

    scheduledDate = serializers.DateField(
        source="scheduled_date",
    )

    exercises = DailyWorkoutExerciseSerializer(
        many=True,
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
        model = DailyWorkoutAssignment
        fields = [
            "id",
            "memberId",
            "memberName",
            "trainerId",
            "trainerName",
            "workoutPlanId",
            "workoutPlanName",
            "scheduledDate",
            "status",
            "notes",
            "exercises",
            "createdAt",
            "updatedAt",
        ]

        read_only_fields = [
            "id",
            "memberName",
            "trainerName",
            "workoutPlanName",
            "status",
            "exercises",
            "createdAt",
            "updatedAt",
        ]

    def get_memberName(self, obj):
        user = obj.member.user
        full_name = user.get_full_name().strip()
        return full_name or user.email

    def get_trainerName(self, obj):
        user = obj.trainer.user
        full_name = user.get_full_name().strip()
        return full_name or user.email

    def validate(self, attrs):
        instance = self.instance

        member = attrs.get(
            "member",
            instance.member if instance else None,
        )

        trainer = attrs.get(
            "trainer",
            instance.trainer if instance else None,
        )

        workout_plan = attrs.get(
            "workout_plan",
            instance.workout_plan if instance else None,
        )

        scheduled_date = attrs.get(
            "scheduled_date",
            instance.scheduled_date if instance else None,
        )

        request = self.context.get("request")
        user = request.user if request else None

        if member and member.status != Member.Status.ACTIVE:
            raise serializers.ValidationError({
                "memberId": "This member is not active."
            })

        if trainer and trainer.status != Trainer.Status.ACTIVE:
            raise serializers.ValidationError({
                "trainerId": "This trainer is not active."
            })

        if workout_plan and workout_plan.status != "Active":
            raise serializers.ValidationError({
                "workoutPlanId": "This workout plan is inactive."
            })

        if workout_plan and not workout_plan.exercises.exists():
            raise serializers.ValidationError({
                "workoutPlanId": (
                    "This workout plan does not contain any exercises."
                )
            })

        # The selected plan must belong to the selected trainer.
        if (
            workout_plan
            and trainer
            and workout_plan.assigned_trainer_id != trainer.id
        ):
            raise serializers.ValidationError({
                "workoutPlanId": (
                    "The selected workout plan does not belong "
                    "to the selected trainer."
                )
            })

        if scheduled_date and scheduled_date < timezone.localdate():
            raise serializers.ValidationError({
                "scheduledDate": (
                    "Workout assignments cannot be created "
                    "for past dates."
                )
            })

        # Prevent duplicate member/date assignments.
        if member and scheduled_date:
            duplicate_assignments = DailyWorkoutAssignment.objects.filter(
                member=member,
                scheduled_date=scheduled_date,
            )

            if instance:
                duplicate_assignments = duplicate_assignments.exclude(
                    pk=instance.pk
                )

            if duplicate_assignments.exists():
                raise serializers.ValidationError({
                    "scheduledDate": (
                        "This member already has a workout "
                        "assigned for this date."
                    )
                })

        # Role-based validation.
        if user:
            role = getattr(user, "role", None)

            if role == User.Role.ADMIN:
                pass

            elif role == User.Role.TRAINER:
                try:
                    trainer_profile = user.trainer_profile
                except Trainer.DoesNotExist:
                    raise serializers.ValidationError(
                        "Trainer profile not found."
                    )

                if trainer.id != trainer_profile.id:
                    raise serializers.ValidationError({
                        "trainerId": (
                            "You can only assign workouts "
                            "under your own trainer profile."
                        )
                    })

                valid_booking = TrainerBooking.objects.filter(
                    member=member,
                    trainer=trainer,
                    status__in=[
                        TrainerBooking.Status.CONFIRMED,
                        TrainerBooking.Status.COMPLETED,
                    ],
                ).exists()

                if not valid_booking:
                    raise serializers.ValidationError({
                        "memberId": (
                            "You can only assign workouts to members "
                            "who have a confirmed or completed "
                            "booking with you."
                        )
                    })

            else:
                raise serializers.ValidationError(
                    "You do not have permission to manage assignments."
                )

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        assignment = DailyWorkoutAssignment.objects.create(
            **validated_data
        )

        plan_exercises = (
            assignment.workout_plan.exercises
            .select_related("exercise")
            .all()
        )

        exercise_snapshots = []

        for plan_exercise in plan_exercises:
            exercise = plan_exercise.exercise

            exercise_snapshots.append(
                DailyWorkoutExercise(
                    assignment=assignment,
                    exercise=exercise,
                    exercise_name=exercise.name,
                    sets=plan_exercise.sets,
                    reps=plan_exercise.reps,
                    rest=plan_exercise.rest,
                    day=plan_exercise.day,
                    instructions=list(
                        exercise.instructions or []
                    ),
                )
            )

        DailyWorkoutExercise.objects.bulk_create(
            exercise_snapshots
        )

        return assignment
