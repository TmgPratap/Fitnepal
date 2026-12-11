from rest_framework import serializers

from trainers.models import Trainer
from .models import TrainerAvailability


class TrainerAvailabilitySerializer(serializers.ModelSerializer):
    trainer_name = serializers.CharField(
        source="trainer.user.get_full_name",
        read_only=True,
    )

    day_name = serializers.CharField(
        source="get_day_of_week_display",
        read_only=True,
    )

    trainer = serializers.PrimaryKeyRelatedField(
        queryset=Trainer.objects.filter(
            status=Trainer.Status.ACTIVE,
            user__is_active=True,
        )
    )

    class Meta:
        model = TrainerAvailability
        fields = [
            "id",
            "trainer",
            "trainer_name",
            "day_of_week",
            "day_name",
            "start_time",
            "end_time",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "trainer_name",
            "day_name",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        trainer = attrs.get(
            "trainer",
            self.instance.trainer if self.instance else None,
        )

        day_of_week = attrs.get(
            "day_of_week",
            self.instance.day_of_week if self.instance else None,
        )

        start_time = attrs.get(
            "start_time",
            self.instance.start_time if self.instance else None,
        )

        end_time = attrs.get(
            "end_time",
            self.instance.end_time if self.instance else None,
        )

        if start_time >= end_time:
            raise serializers.ValidationError({
                "end_time": "End time must be later than start time."
            })

        overlapping = TrainerAvailability.objects.filter(
            trainer=trainer,
            day_of_week=day_of_week,
            start_time__lt=end_time,
            end_time__gt=start_time,
        )

        if self.instance:
            overlapping = overlapping.exclude(pk=self.instance.pk)

        if overlapping.exists():
            raise serializers.ValidationError(
                "This availability period overlaps with an existing "
                "schedule for this trainer."
            )

        return attrs