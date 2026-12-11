
from rest_framework import serializers

from .models import Exercise


class ExerciseSerializer(serializers.ModelSerializer):
    muscleGroup = serializers.ChoiceField(
        source="muscle_group",
        choices=Exercise._meta.get_field("muscle_group").choices,
    )

    caloriesBurned = serializers.IntegerField(
        source="calories_burned",
        min_value=0,
    )

    createdAt = serializers.DateTimeField(read_only=True)

    class Meta:
        model = Exercise
        fields = [
            "id",
            "name",
            "category",
            "muscleGroup",
            "difficulty",
            "equipment",
            "instructions",
            "description",
            "duration",
            "caloriesBurned",
            "status",
            "createdAt",
        ]
        read_only_fields = ["id", "createdAt"]

    def validate_equipment(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError(
                "Equipment must be a list."
            )

        if not all(isinstance(item, str) for item in value):
            raise serializers.ValidationError(
                "Every equipment item must be a string."
            )

        return value

    def validate_instructions(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError(
                "Instructions must be a list."
            )

        if not all(isinstance(item, str) for item in value):
            raise serializers.ValidationError(
                "Every instruction must be a string."
            )

        return value
