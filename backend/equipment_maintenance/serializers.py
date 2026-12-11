
from rest_framework import serializers

from equipment.models import Equipment
from .models import Maintenance


class MaintenanceSerializer(serializers.ModelSerializer):
    equipment_id = serializers.PrimaryKeyRelatedField(
        source="equipment",
        queryset=Equipment.objects.all(),
    )

    equipment_name = serializers.CharField(
        source="equipment.name",
        read_only=True,
    )

    class Meta:
        model = Maintenance
        fields = [
            "id",
            "equipment_id",
            "equipment_name",
            "maintenance_type",
            "priority",
            "status",
            "scheduled_date",
            "completed_date",
            "assigned_technician",
            "cost",
            "description",
            "notes",
            "created_at",
        ]

        read_only_fields = ["id", "created_at"]

    def validate_assigned_technician(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Assigned technician is required."
            )

        return value

    def validate_cost(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Maintenance cost cannot be negative."
            )

        return value

    def validate_description(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Maintenance description is required."
            )

        return value

    def validate(self, attrs):
        scheduled_date = attrs.get(
            "scheduled_date",
            getattr(self.instance, "scheduled_date", None),
        )

        completed_date = attrs.get(
            "completed_date",
            getattr(self.instance, "completed_date", None),
        )

        status = attrs.get(
            "status",
            getattr(self.instance, "status", Maintenance.Status.PENDING),
        )

        if completed_date and scheduled_date:
            if completed_date < scheduled_date:
                raise serializers.ValidationError({
                    "completed_date": (
                        "Completion date cannot be before the scheduled date."
                    )
                })

        if status == Maintenance.Status.COMPLETED and not completed_date:
            raise serializers.ValidationError({
                "completed_date": (
                    "A completion date is required for completed maintenance."
                )
            })

        if status != Maintenance.Status.COMPLETED and completed_date:
            raise serializers.ValidationError({
                "completed_date": (
                    "Only completed maintenance can have a completion date."
                )
            })

        return attrs
