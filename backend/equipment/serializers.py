
from rest_framework import serializers

from .models import Equipment


class EquipmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equipment
        fields = [
            "id",
            "name",
            "category",
            "brand",
            "model",
            "quantity",
            "condition",
            "status",
            "purchase_date",
            "purchase_cost",
            "location",
            "last_maintenance",
            "next_maintenance",
            "description",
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
                "Equipment name cannot be empty."
            )

        return value

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError(
                "Quantity must be at least 1."
            )

        return value

    def validate_purchase_cost(self, value):
        if value is not None and value < 0:
            raise serializers.ValidationError(
                "Purchase cost cannot be negative."
            )

        return value

    def validate_brand(self, value):
        return value.strip()

    def validate_model(self, value):
        return value.strip()

    def validate_location(self, value):
        return value.strip()

    def validate_description(self, value):
        return value.strip()

    def validate(self, attrs):
        last_maintenance = attrs.get(
            "last_maintenance",
            getattr(self.instance, "last_maintenance", None),
        )

        next_maintenance = attrs.get(
            "next_maintenance",
            getattr(self.instance, "next_maintenance", None),
        )

        if (
            last_maintenance
            and next_maintenance
            and next_maintenance < last_maintenance
        ):
            raise serializers.ValidationError({
                "next_maintenance": (
                    "Next maintenance cannot be before "
                    "the last maintenance date."
                )
            })

        return attrs
