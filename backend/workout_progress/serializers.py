
from rest_framework import serializers


class WorkoutOverviewSerializer(serializers.Serializer):
    totalWorkouts = serializers.IntegerField()
    completedWorkouts = serializers.IntegerField()
    completionRate = serializers.FloatField()
    totalReps = serializers.IntegerField()
    totalVolumeKg = serializers.FloatField()
    weeklyWorkouts = serializers.IntegerField()
    monthlyWorkouts = serializers.IntegerField()
    currentStreak = serializers.IntegerField()


class WorkoutActivitySerializer(serializers.Serializer):
    date = serializers.DateField()
    workouts = serializers.IntegerField()


class ExerciseHistoryEntrySerializer(serializers.Serializer):
    date = serializers.DateField()
    reps = serializers.IntegerField(allow_null=True)
    weightKg = serializers.FloatField(allow_null=True)
    setNumber = serializers.IntegerField()


class ExerciseProgressSerializer(serializers.Serializer):
    exerciseId = serializers.UUIDField()
    exerciseName = serializers.CharField()
    history = ExerciseHistoryEntrySerializer(many=True)
