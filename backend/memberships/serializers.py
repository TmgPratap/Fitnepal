from rest_framework import serializers

from .models import MembershipPlan


class MembershipPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = MembershipPlan
        fields = [
            "id",
            "name",
            "description",
            "price",
            "duration",
            "features",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]

    def validate_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Plan name cannot be empty."
            )

        return value

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Price cannot be negative."
            )

        return value

    def validate_duration(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Duration must be greater than zero."
            )

        return value

    def validate_features(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError(
                "Features must be a list."
            )

        cleaned_features = []

        for feature in value:
            if not isinstance(feature, str):
                raise serializers.ValidationError(
                    "Each feature must be a string."
                )

            feature = feature.strip()

            if feature:
                cleaned_features.append(feature)

        return cleaned_features