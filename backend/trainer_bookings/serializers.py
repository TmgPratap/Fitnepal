
from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from members.models import Member
from trainers.models import Trainer
from trainer_availability.models import TrainerAvailability

from .models import TrainerBooking


class TrainerBookingSerializer(serializers.ModelSerializer):
    member_name = serializers.SerializerMethodField(read_only=True)
    trainer_name = serializers.SerializerMethodField(read_only=True)

    trainer_specialization = serializers.CharField(
        source="trainer.specialization",
        read_only=True,
    )

    class Meta:
        model = TrainerBooking
        fields = [
            "id",
            "member",
            "member_name",
            "trainer",
            "trainer_name",
            "trainer_specialization",
            "booking_date",
            "start_time",
            "end_time",
            "status",
            "notes",
            "cancelled_by",
            "cancellation_reason",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "member",
            "member_name",
            "trainer_name",
            "trainer_specialization",
            "status",
            "cancelled_by",
            "cancellation_reason",
            "created_at",
            "updated_at",
        ]

    def get_member_name(self, obj):
        return obj.member.user.get_full_name() or obj.member.user.email

    def get_trainer_name(self, obj):
        return obj.trainer.user.get_full_name() or obj.trainer.user.email

    def validate_trainer(self, value):
        if value.status != Trainer.Status.ACTIVE or not value.user.is_active:
            raise serializers.ValidationError(
                "This trainer is currently unavailable."
            )

        return value

    def validate_booking_date(self, value):
        today = timezone.localdate()

        if value < today:
            raise serializers.ValidationError(
                "You cannot book a session in the past."
            )

        return value

    def validate(self, attrs):
        trainer = attrs.get(
            "trainer",
            self.instance.trainer if self.instance else None,
        )

        booking_date = attrs.get(
            "booking_date",
            self.instance.booking_date if self.instance else None,
        )

        start_time = attrs.get(
            "start_time",
            self.instance.start_time if self.instance else None,
        )

        end_time = attrs.get(
            "end_time",
            self.instance.end_time if self.instance else None,
        )

        if start_time and end_time and start_time >= end_time:
            raise serializers.ValidationError({
                "end_time": "End time must be later than start time."
            })

        if booking_date and start_time and booking_date == timezone.localdate():
            now = timezone.localtime().time()

            if start_time <= now:
                raise serializers.ValidationError({
                    "start_time": "The selected time must be in the future."
                })

        if trainer and booking_date and start_time and end_time:
            day_of_week = booking_date.weekday()

            available = TrainerAvailability.objects.filter(
                trainer=trainer,
                day_of_week=day_of_week,
                start_time__lte=start_time,
                end_time__gte=end_time,
            ).exists()

            if not available:
                raise serializers.ValidationError(
                    "The selected time is outside the trainer's availability."
                )

            overlapping = TrainerBooking.objects.filter(
                trainer=trainer,
                booking_date=booking_date,
                start_time__lt=end_time,
                end_time__gt=start_time,
                status__in=[
                    TrainerBooking.Status.PENDING,
                    TrainerBooking.Status.CONFIRMED,
                ],
            )

            if self.instance:
                overlapping = overlapping.exclude(pk=self.instance.pk)

            if overlapping.exists():
                raise serializers.ValidationError(
                    "This trainer already has a booking during that time."
                )

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        request = self.context["request"]

        try:
            member = request.user.member_profile
        except Member.DoesNotExist:
            raise serializers.ValidationError({
                "member": "Member profile not found."
            })

        trainer = validated_data["trainer"]
        booking_date = validated_data["booking_date"]
        start_time = validated_data["start_time"]
        end_time = validated_data["end_time"]

        member = Member.objects.select_for_update().get(pk=member.pk)

        trainer = Trainer.objects.select_for_update().select_related(
            "user"
        ).get(pk=trainer.pk)

        if not trainer.user.is_active or trainer.status != Trainer.Status.ACTIVE:
            raise serializers.ValidationError({
                "trainer": "This trainer is not currently available."
            })

        availability_exists = TrainerAvailability.objects.filter(
            trainer=trainer,
            day_of_week=booking_date.weekday(),
            start_time__lte=start_time,
            end_time__gte=end_time,
        ).exists()

        if not availability_exists:
            raise serializers.ValidationError({
                "non_field_errors": [
                    "The selected time is outside the trainer's availability."
                ]
            })

        overlapping_bookings = TrainerBooking.objects.filter(
            trainer=trainer,
            booking_date=booking_date,
            status__in=[
                TrainerBooking.Status.PENDING,
                TrainerBooking.Status.CONFIRMED,
            ],
            start_time__lt=end_time,
            end_time__gt=start_time,
        )

        if overlapping_bookings.exists():
            raise serializers.ValidationError({
                "non_field_errors": [
                    "This trainer already has a booking during the selected time."
                ]
            })

        member_overlapping = TrainerBooking.objects.filter(
            member=member,
            booking_date=booking_date,
            status__in=[
                TrainerBooking.Status.PENDING,
                TrainerBooking.Status.CONFIRMED,
            ],
            start_time__lt=end_time,
            end_time__gt=start_time,
        )

        if member_overlapping.exists():
            raise serializers.ValidationError({
                "non_field_errors": [
                    "You already have another session during the selected time."
                ]
            })

        return TrainerBooking.objects.create(
            member=member,
            trainer=trainer,
            booking_date=booking_date,
            start_time=start_time,
            end_time=end_time,
            notes=validated_data.get("notes", ""),
        )
